import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { ArrowLeft, FilePlus2 } from 'lucide-react';
import { api } from '../lib/api';

const initialForm = { area: '', landmark: '', description: '', wasteType: 'Household' };

export default function NewReport() {
  const navigate = useNavigate();
  const [form, setForm] = useState(initialForm);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  function update(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) {
    setForm(current => ({ ...current, [e.target.name]: e.target.value }));
  }

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setError('');
    if (form.description.trim().length < 10) {
      setError('Description must contain at least 10 characters.');
      return;
    }
    setBusy(true);
    try {
      const result = await api<{ report: { _id: string } }>('/reports', {
        method: 'POST',
        body: JSON.stringify(form)
      });
      navigate(`/app/reports/${result.report._id}`);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to submit report.');
    } finally {
      setBusy(false);
    }
  }

  return <>
    <Link to="/app" className="back-link"><ArrowLeft size={16} /> Dashboard</Link>
    <div className="page-title-row"><div><span className="eyebrow">COMMUNITY REPORTING</span><h1>Report garbage</h1><p>Enter the location and details of the waste. No GPS or photo is needed.</p></div></div>
    <form onSubmit={submit} className="panel report-form">
      <div className="form-section-title"><span>01</span><div><h2>Garbage report details</h2><p>All four fields below are required.</p></div></div>
      <div className="form-grid">
        <label>Area <input name="area" required maxLength={120} value={form.area} onChange={update} placeholder="Enter area / neighbourhood" /></label>
        <label>Landmark <input name="landmark" required maxLength={160} value={form.landmark} onChange={update} placeholder="Enter a nearby landmark" /></label>
        <label>Waste type
          <select name="wasteType" value={form.wasteType} onChange={update}>
            {['Household', 'Plastic', 'Construction', 'Other'].map(type => <option key={type} value={type}>{type}</option>)}
          </select>
        </label>
        <label className="span-two">Description
          <textarea name="description" required minLength={10} maxLength={2000} rows={5} value={form.description} onChange={update} placeholder="Describe the garbage issue (minimum 10 characters)" />
          <small>{form.description.trim().length}/2000 characters · Minimum 10 characters.</small>
        </label>
      </div>
      {error && <p role="alert" className="form-error">{error}</p>}
      <div className="form-footer"><span><FilePlus2 size={16} /> Reported by and date are added automatically.</span><button className="btn btn-primary" disabled={busy}>{busy ? 'Submitting…' : 'Submit report'}</button></div>
    </form>
  </>;
}
