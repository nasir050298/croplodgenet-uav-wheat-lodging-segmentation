import { BarChart3, Bot, Database, FileText, Home, Layers3, LogOut, Map, Microscope, UploadCloud, Wheat } from 'lucide-react';
import { motion } from 'framer-motion';

const nav = [
  ['dashboard','Dashboard',Home], ['analyzer','Image Analyzer',UploadCloud], ['models','Model Lab',Microscope],
  ['datasets','PA/AP Datasets',Database], ['reports','Reports',FileText], ['analytics','Analytics',BarChart3],
  ['fields','Field Map',Map], ['research','Research Notes',Layers3], ['assistant','AI Assistant',Bot]
] as const;

export default function Layout({ page, setPage, user, onLogout, children }: any) {
  return <div className="min-h-screen bg-lab">
    <div className="fixed inset-0 bg-grid bg-[length:42px_42px] opacity-40" />
    <div className="relative flex min-h-screen">
      <aside className="hidden w-80 shrink-0 border-r border-emerald-200/10 bg-field-950/70 p-5 backdrop-blur-xl lg:block">
        <div className="mb-8 flex items-center gap-3 rounded-3xl border border-emerald-200/15 bg-emerald-300/10 p-4">
          <div className="grid h-12 w-12 place-items-center rounded-2xl bg-emerald-300 text-field-950"><Wheat /></div>
          <div><h1 className="text-xl font-black">CropLodgeNet</h1><p className="text-xs text-emerald-100/70">UAV wheat lodging AI platform</p></div>
        </div>
        <nav className="space-y-2">
          {nav.map(([id,label,Icon]) => <button key={id} onClick={()=>setPage(id)} className={`flex w-full items-center gap-3 rounded-2xl px-4 py-3 text-left transition ${page===id?'bg-emerald-300 text-field-950 shadow-glow':'text-emerald-50/75 hover:bg-emerald-300/10 hover:text-white'}`}><Icon size={19}/><span className="font-semibold">{label}</span></button>)}
        </nav>
      </aside>
      <main className="relative flex-1 p-4 lg:p-8">
        <header className="mb-6 flex flex-wrap items-center justify-between gap-4 rounded-3xl border border-emerald-200/15 bg-field-950/55 p-4 backdrop-blur-xl">
          <div><p className="text-sm text-emerald-200/70">AI Research Workspace</p><h2 className="text-2xl font-black">Wheat Lodging Segmentation Command Center</h2></div>
          <div className="flex items-center gap-3"><div className="text-right"><p className="font-bold">{user?.name}</p><p className="text-xs text-emerald-200/70">{user?.role}</p></div><button className="btn-outline flex items-center gap-2" onClick={onLogout}><LogOut size={16}/> Logout</button></div>
        </header>
        <motion.div initial={{opacity:0,y:18}} animate={{opacity:1,y:0}} transition={{duration:.35}}>{children}</motion.div>
      </main>
    </div>
  </div>
}
