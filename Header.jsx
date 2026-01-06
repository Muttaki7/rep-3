export default function Header({ user, onLogout }) {
  return (
    <div className="p-3 border-bottom d-flex justify-content-between">
      <strong>ERP System</strong>
      <button onClick={onLogout} className="btn btn-sm btn-danger">Logout</button>
    </div>
  );
}