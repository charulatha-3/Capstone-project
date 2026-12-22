import { Navigate, Route, Routes } from 'react-router-dom';
import { useAuth } from './context/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';
import Layout from './components/Layout';
import Login from './pages/Login';
import Register from './pages/Register';
import Report from './pages/Report';
import MyReports from './pages/MyReports';
import Admin from './pages/Admin';
export default function App(){const {user,loading}=useAuth();if(loading)return <div className="page-loader">Loading CleanLoop...</div>;return <Routes>
<Route path="/login" element={user?<Navigate to={user.role==='admin'?'/admin':'/my-reports'}/>:<Login/>}/>
<Route path="/register" element={user?<Navigate to="/my-reports"/>:<Register/>}/>
<Route element={<ProtectedRoute><Layout/></ProtectedRoute>}>
<Route path="/report" element={<ProtectedRoute role="user"><Report/></ProtectedRoute>}/>
<Route path="/my-reports" element={<ProtectedRoute role="user"><MyReports/></ProtectedRoute>}/>
<Route path="/admin" element={<ProtectedRoute role="admin"><Admin/></ProtectedRoute>}/>
</Route><Route path="*" element={<Navigate to={user?(user.role==='admin'?'/admin':'/my-reports'):'/login'} replace/>}/>
</Routes>}