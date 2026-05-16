import { motion } from 'framer-motion';
import { Eye, Lock, Mail, ShieldCheck, Wheat } from 'lucide-react';
import { useState } from 'react';
import { login } from '../services/api';

export default function Login({ onLogin }: any) {
  const [email,setEmail]=useState('admin@croplodgenet.ai');
  const [password,setPassword]=useState('password123');
  const [error,setError]=useState('');
  async function submit(e:any){ e.preventDefault(); setError(''); try{ const data=await login(email,password); onLogin(data.user); }catch{ setError('Invalid demo credentials or backend is not running.'); }}
  return <div className="min-h-screen bg-lab p-5 text-white">
    <div className="fixed inset-0 bg-grid bg-[length:42px_42px] opacity-40" />
    <div className="relative mx-auto grid min-h-screen max-w-7xl items-center gap-10 lg:grid-cols-2">
      <motion.div initial={{opacity:0,x:-30}} animate={{opacity:1,x:0}} className="space-y-7">
        <div className="inline-flex items-center gap-3 rounded-full border border-emerald-200/20 bg-emerald-300/10 px-5 py-2 text-emerald-100"><Wheat size={18}/> UAV RGB + Semantic Segmentation</div>
        <h1 className="text-5xl font-black leading-tight lg:text-7xl">CropLodgeNet<br/><span className="text-emerald-300">AI Lodging Mask</span> Platform</h1>
        <p className="max-w-2xl text-lg text-emerald-50/70">A research-grade command center for UAV wheat lodging segmentation, PA/AP dataset benchmarking, model comparison, and AI-assisted field monitoring.</p>
        <div className="grid gap-4 sm:grid-cols-3">
          {['LW-U2SNet Ready','Mask Overlay UI','PA/AP Benchmark'].map((x,i)=><div key={x} className="card scanline"><p className="text-3xl font-black text-wheat-400">0{i+1}</p><p className="mt-2 text-sm text-emerald-50/75">{x}</p></div>)}
        </div>
      </motion.div>
      <motion.form initial={{opacity:0,scale:.96}} animate={{opacity:1,scale:1}} onSubmit={submit} className="card mx-auto w-full max-w-md p-8">
        <div className="mb-6 flex items-center gap-3"><div className="grid h-12 w-12 place-items-center rounded-2xl bg-emerald-300 text-field-950"><ShieldCheck/></div><div><h2 className="text-2xl font-black">Research Login</h2><p className="text-sm text-emerald-200/70">Use demo account</p></div></div>
        <label className="mb-2 block text-sm font-semibold text-emerald-100">Email</label>
        <div className="mb-4 flex items-center gap-3 rounded-2xl border border-emerald-200/15 bg-field-950/60 px-4"><Mail className="text-emerald-300" size={20}/><input className="w-full bg-transparent py-3 outline-none" value={email} onChange={e=>setEmail(e.target.value)} /></div>
        <label className="mb-2 block text-sm font-semibold text-emerald-100">Password</label>
        <div className="mb-4 flex items-center gap-3 rounded-2xl border border-emerald-200/15 bg-field-950/60 px-4"><Lock className="text-emerald-300" size={20}/><input type="password" className="w-full bg-transparent py-3 outline-none" value={password} onChange={e=>setPassword(e.target.value)} /><Eye size={18} className="text-emerald-200/50"/></div>
        {error && <p className="mb-4 rounded-xl bg-red-500/15 p-3 text-sm text-red-100">{error}</p>}
        <button className="btn-primary w-full">Launch Platform</button>
        <div className="mt-5 rounded-2xl bg-emerald-300/10 p-4 text-xs text-emerald-50/70"><b>Demo:</b> admin@croplodgenet.ai / password123<br/>researcher@croplodgenet.ai / password123</div>
      </motion.form>
    </div>
  </div>
}
