export default function StatusPill({ status }: { status: string }) {
  const tone = status === 'Collected' ? 'success' : status === 'In Progress' ? 'info' : 'warning';
  return <span className={`status status-${tone}`}><span aria-hidden="true">●</span> {status}</span>;
}
