import { useState } from 'react';
import Layout from './components/Layout';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import Analyzer from './pages/Analyzer';
import { Analytics, Assistant, Datasets, FieldMap, ModelLab, Reports, ResearchNotes } from './pages/SimplePages';

export default function App(){
 const [user,setUser]=useState<any>(()=>JSON.parse(localStorage.getItem('cln_user')||'null'));
 const [page,setPage]=useState('dashboard');
 function onLogin(u:any){localStorage.setItem('cln_user',JSON.stringify(u)); setUser(u)}
 function logout(){localStorage.removeItem('cln_user'); setUser(null)}
 if(!user) return <Login onLogin={onLogin}/>;
 const pages:any={dashboard:<Dashboard/>, analyzer:<Analyzer/>, models:<ModelLab/>, datasets:<Datasets/>, reports:<Reports/>, analytics:<Analytics/>, fields:<FieldMap/>, research:<ResearchNotes/>, assistant:<Assistant/>};
 return <Layout page={page} setPage={setPage} user={user} onLogout={logout}>{pages[page]||<Dashboard/>}</Layout>
}
