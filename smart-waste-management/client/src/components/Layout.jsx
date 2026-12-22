import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { Leaf, LayoutDashboard, PlusCircle, ClipboardList, LogOut } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
export default function Layout() {
  const { user, logout } = useAuth(); const navigate = useNavigate();
  function signOut() { logout(); navigate('/login'); }
  return <div className="app-shell"><aside className="sidebar">
    <div className="brand"><span className="brand-mark"><Leaf size={21}/></span><span>Clean<span className="brand-light">Loop</span><small>SMART WASTE MANAGEMENT</small></span></div>
    <div className="nav-label">WORKSPACE</div>
    {user?.role === 'admin' ? <NavLink to="/admin" className={({isActive})=>`nav-link ${isActive?'active':''}`}><LayoutDashboard size={18}/> Admin dashboard</NavLink> :
      <><NavLink to="/report" className={({isActive})=>`nav-link ${isActive?'active':''}`}><PlusCircle size={18}/> Report garbage</NavLink><NavLink to="/my-reports" className={({isActive})=>`nav-link ${isActive?'active':''}`}><ClipboardList size={18}/> My reports</NavLink></>}
    <div className="sidebar-bottom"><div className="profile"><div className="avatar">{user?.name?.[0]?.toUpperCase() || 'U'}</div><div><b>{user?.name}</b><small>{user?.role === 'admin' ? 'Administrator' : 'Citizen account'}</small></div></div><button className="logout-btn" onClick={signOut}><LogOut size={17}/> Sign out</button></div>
  </aside><main className="main-content"><header className="topbar"><span>Community cleanliness portal</span><span className="online-dot">● &nbsp;Service portal</span></header><div className="content-wrap"><Outlet/></div></main></div>;
}