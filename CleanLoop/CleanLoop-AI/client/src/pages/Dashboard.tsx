import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Activity, CheckCircle2, Clock3, FilePlus2, Recycle } from 'lucide-react';
import { api } from '../lib/api';
import StatusPill from '../components/StatusPill';
import { useAuth } from '../context/AuthContext';

type Report = { _id: string; reportId: string; area: string; wasteType: string; status: string; date: string };
type Summary = { total: number; reported: number; inProgress: number; collected: number };

export default function Dashboard() {
  const { user } = useAuth();
  const [reports, setReports] = useState<Report[]>([]);
  const [summary, setSummary] = useState<Summary | null>(null);
  const [error, setError] = useState('');

  useEffect(() => {
    api<{ reports: Report[] }>('/reports?limit=6').then(data => setReports(data.reports)).catch(err => setError(err.message));
    if (user?.role === 'Admin') api<Summary>('/reports/admin/summary').then(setSummary).catch(err => setError(err.message));
  }, [user]);

  const cards = user?.role === 'Admin'
    ? [['Total reports', summary?.total ?? '—', Activity], ['Reported', summary?.reported ?? '—', Clock3], ['In progress', summary?.inProgress ?? '—', Recycle], ['Collected', summary?.collected ?? '—', CheckCircle2]]
    : [['My reports', reports.length, Activity], ['Reported', reports.filter(r => r.status === 'Reported').length, Clock3], ['In progress', reports.filter(r => r.status === 'In Progress').length, Recycle], ['Collected', reports.filter(r => r.status === 'Collected').length, CheckCircle2]];

  return <>
    <div className="page-title-row"><div><span className="eyebrow">CLEANLOOP DASHBOARD</span><h1>{user?.role === 'Admin' ? 'Admin dashboard' : 'Citizen dashboard'}</h1><p>Track garbage reports and collection progress.</p></div>
      {user?.role !== 'Admin' && <Link to="/app/new-report" className="btn btn-primary"><FilePlus2 size={17} /> Report garbage</Link>}
    </div>
    <div className="stat-grid">{cards.map(([label, value, Icon]: any) => <article className="stat-card" key={label}><div className="stat-top"><span>{label}</span><Icon size={19} /></div><strong>{value}</strong><small>Live report records</small></article>)}</div>
    <section className="panel reports-panel"><div className="panel-heading"><div><h2>{user?.role === 'Admin' ? 'Recent community reports' : 'My recent reports'}</h2><p>Latest garbage reports and their status</p></div><Link to="/app/reports">View all</Link></div>
      {error && <p role="alert" className="form-error">{error}</p>}
      {reports.length === 0 ? <div className="empty-state"><div><Recycle size={26} /></div><h3>No reports yet</h3><p>Submit a garbage report to get started.</p>{user?.role !== 'Admin' && <Link to="/app/new-report" className="btn btn-primary">Report garbage</Link>}</div> :
        <div className="report-list">{reports.map(report => <Link to={`/app/reports/${report._id}`} className="report-row" key={report._id}><div className="report-symbol"><Recycle size={19} /></div><div className="report-main"><b>{report.wasteType} waste · {report.area}</b><small>{report.reportId} · {new Date(report.date).toLocaleDateString()}</small></div><StatusPill status={report.status} /></Link>)}</div>}
    </section>
  </>;
}
