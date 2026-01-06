export default function Sidebar({ setModule }) {
  return (
    <div className="bg-dark text-white p-3" style={{width:"200px"}}>
      <div onClick={()=>setModule("dashboard")}>Dashboard</div>
      <div onClick={()=>setModule("users")}>Users</div>
    </div>
  );
}