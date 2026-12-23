import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Search, Plus, ArrowLeft } from 'lucide-react';
import { api } from '../lib/api';
import StatusPill from '../components/StatusPill';
import { useAuth } from '../context/AuthContext';

type Report = {
  _id: string; reportId: string; area: string; landmark: string; description: string;
  wasteType: string; status: 'Reported' | 'In Progress' | 'Collected'; date: string;
  reportedBy?: { name?: string; email?: string };
};

export function Reports() {
  const { user } = useAuth();
  const [reports, setReports] = useState<Report[]>([]);
  const [q, setQ] = useState('');
  const [status, setStatus] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    const params = new URLSearchParams();
    if (q) params.set('q', q);
    if (status) params.set('status', status);
    api<{ reports: Report[] }>(`/reports?${params}`).then(data => setReports(data.reports)).catch(err => setError(err.message));
  }, [q, status]);

  return <>
    <div className="page-title-row"><div><span className="eyebrow">REPORT CENTER</span><h1>{user?.role === 'Admin' ? 'All garbage reports' : 'My reports'}</h1><p>Search reports and check their collection status.</p></div>
      {user?.role !== 'Admin' && <Link to="/app/new-report" className="btn btn-primary"><Plus size={17} /> New report</Link>}
    </div>
    <section className="panel">
      <div className="filter-row">
        <label className="search-box"><Search size={17} /><input aria-label="Search reports" placeholder="Search report ID, area or landmark" value={q} onChange={e => setQ(e.target.value)} /></label>
        <select aria-label="Filter by status" value={status} onChange={e => setStatus(e.target.value)}>
          <option value="">All statuses</option>{['Reported', 'In Progress', 'Collected'].map(s => <option key={s}>{s}</option>)}
        </select>
      </div>
      {error && <p role="alert" className="form-error">{error}</p>}
      {reports.length === 0 ? <div className="empty-state"><h3>No reports found</h3><p>Try another search or submit a new report.</p></div> :
        <div className="table-wrap"><table><thead><tr><th>Report ID</th><th>Waste type</th><th>Area</th><th>Date</th><th>Status</th><th>Details</th></tr></thead>
          <tbody>{reports.map(report => <tr key={report._id}><td><b>{report.reportId}</b></td><td>{report.wasteType}</td><td>{report.area}</td><td>{new Date(report.date).toLocaleDateString()}</td><td><StatusPill status={report.status} /></td><td><Link className="table-link" to={`/app/reports/${report._id}`}>View</Link></td></tr>)}</tbody>
        </table></div>}
    </section>
  </>;
}

export function ReportDetails() {
  const { id } = useParams();
  const { user } = useAuth();
  const [report, setReport] = useState<Report | null>(null);
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);

  async function load() {
    try { const data = await api<{ report: Report }>(`/reports/${id}`); setReport(data.report); }
    catch (err) { setError(err instanceof Error ? err.message : 'Unable to load report'); }
  }
  useEffect(() => { load(); }, [id]);

  async function changeStatus(nextStatus: string) {
    if (!report) return;
    setSaving(true); setError('');
    try {
      await api(`/reports/${report._id}/status`, { method: 'PATCH', body: JSON.stringify({ status: nextStatus }) });
      await load();
    } catch (err) { setError(err instanceof Error ? err.message : 'Unable to update status'); }
    finally { setSaving(false); }
  }

  if (error && !report) return <div className="panel"><p role="alert">{error}</p><Link to="/app/reports">Back to reports</Link></div>;
  if (!report) return <div className="loading">Loading report…</div>;

  return <>
    <Link to="/app/reports" className="back-link"><ArrowLeft size={16} /> Back to reports</Link>
    <div className="page-title-row"><div><span className="eyebrow">{report.reportId}</span><h1>{report.wasteType} waste report</h1><p>Submitted on {new Date(report.date).toLocaleString()}</p></div><StatusPill status={report.status} /></div>
    <div className="detail-grid">
      <section className="panel"><h2>Report details</h2>
        <div className="detail-item"><small>Area</small><b>{report.area}</b></div>
        <div className="detail-item"><small>Landmark</small><b>{report.landmark}</b></div>
        <div className="detail-item"><small>Description</small><p>{report.description}</p></div>
        <div className="detail-item"><small>Waste type</small><b>{report.wasteType}</b></div>
        <div className="detail-item"><small>Reported by</small><b>{report.reportedBy?.name || 'Current user'}</b></div>
        {user?.role === 'Admin' && <div className="detail-item"><small>Update collection status</small>
          <select aria-label="Update status" value={report.status} disabled={saving} onChange={e => changeStatus(e.target.value)}>
            {['Reported', 'In Progress', 'Collected'].map(s => <option key={s}>{s}</option>)}
          </select>
        </div>}
        {error && <p role="alert" className="form-error">{error}</p>}
      </section>
      <section className="panel"><h2>Collection status</h2>
        <div className="timeline">{['Reported', 'In Progress', 'Collected'].map((s, i) => <div className="timeline-item" key={s}><span /><div><b>{s}</b><p>{report.status === s ? 'Current status' : i < ['Reported', 'In Progress', 'Collected'].indexOf(report.status) ? 'Completed' : 'Pending'}</p></div></div>)}</div>
      </section>
    </div>
  </>;
}
