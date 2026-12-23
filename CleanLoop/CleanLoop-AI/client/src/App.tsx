import { Routes,Route,Navigate } from 'react-router-dom';
import { PublicLayout,AppLayout } from './components/Layout';
import ProtectedRoute from './components/ProtectedRoute';
import Home from './pages/Home';
import {Login,Register,ForgotPassword} from './pages/Auth';
import Dashboard from './pages/Dashboard';
import {Reports,ReportDetails} from './pages/Reports';
import NewReport from './pages/NewReport';
import Notifications from './pages/Notifications';
import {About,Contact,Legal} from './pages/StaticPages';

export default function App(){return <><a className="skip-link" href="#main-content">Skip to main content</a><Routes>
<Route element={<PublicLayout/>}><Route path="/" element={<Home/>}/><Route path="/about" element={<About/>}/><Route path="/mission" element={<About/>}/><Route path="/features" element={<About/>}/><Route path="/how-it-works" element={<About/>}/><Route path="/community-impact" element={<About/>}/><Route path="/contact" element={<Contact/>}/><Route path="/faq" element={<About/>}/><Route path="/privacy" element={<Legal/>}/><Route path="/terms" element={<Legal/>}/></Route>
<Route path="/login" element={<Login/>}/><Route path="/register" element={<Register/>}/><Route path="/forgot-password" element={<ForgotPassword/>}/>
<Route element={<ProtectedRoute/>}><Route path="/app" element={<AppLayout/>}><Route index element={<Dashboard/>}/><Route path="new-report" element={<NewReport/>}/><Route path="reports" element={<Reports/>}/><Route path="reports/:id" element={<ReportDetails/>}/><Route path="notifications" element={<Notifications/>}/></Route></Route>
<Route path="*" element={<Navigate to="/" replace/>}/>
</Routes></>}
