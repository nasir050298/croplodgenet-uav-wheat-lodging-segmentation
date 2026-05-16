import { motion } from 'framer-motion';
import { ImagePlus, ScanSearch, UploadCloud } from 'lucide-react';
import { useState } from 'react';
import { analyzeImage } from '../services/api';

export default function Analyzer(){
 const [file,setFile]=useState<File|null>(null); const [preview,setPreview]=useState(''); const [result,setResult]=useState<any>(null); const [loading,setLoading]=useState(false);
 function pick(e:any){const f=e.target.files?.[0]; if(f){setFile(f); setPreview(URL.createObjectURL(f)); setResult(null)}}
 async function run(){if(!file)return; setLoading(true); try{setResult(await analyzeImage(file));} finally{setLoading(false)}}
 return <div className="grid gap-6 xl:grid-cols-2">
  <div className="card"><h3 className="mb-2 text-2xl font-black">UAV Image Analyzer</h3><p className="mb-6 text-emerald-100/65">Upload a wheat field RGB patch and run a demo lodging-mask segmentation workflow.</p>
    <label className="scanline flex min-h-72 cursor-pointer flex-col items-center justify-center rounded-3xl border-2 border-dashed border-emerald-300/30 bg-field-950/50 p-8 text-center hover:bg-emerald-300/5">{preview?<img src={preview} className="max-h-72 rounded-2xl object-contain"/>:<><ImagePlus className="mb-4 text-emerald-300" size={54}/><b>Drop or select UAV wheat image</b><span className="mt-2 text-sm text-emerald-100/60">JPG, PNG, WEBP supported</span></>}<input type="file" accept="image/*" onChange={pick} className="hidden"/></label>
    <button onClick={run} disabled={!file||loading} className="btn-primary mt-5 flex w-full items-center justify-center gap-2 disabled:opacity-50"><ScanSearch size={18}/>{loading?'Analyzing lodging mask...':'Run Segmentation'}</button>
  </div>
  <div className="card"><h3 className="mb-5 text-2xl font-black">Prediction Workspace</h3>{!result?<div className="grid min-h-96 place-items-center rounded-3xl border border-emerald-200/10 bg-field-950/45 text-center"><div><UploadCloud className="mx-auto mb-4 text-emerald-300" size={58}/><p className="text-emerald-100/65">Segmentation mask will appear here.</p></div></div>:<motion.div initial={{opacity:0,scale:.96}} animate={{opacity:1,scale:1}} className="space-y-5"><div className="relative overflow-hidden rounded-3xl border border-emerald-200/15 bg-field-950/50">{preview&&<img src={preview} className="h-80 w-full object-cover opacity-80"/>}<div className="mask-overlay absolute inset-0 mix-blend-screen opacity-75"/><div className="absolute bottom-4 left-4 rounded-2xl bg-field-950/80 p-4 backdrop-blur"><b className="text-wheat-400">Predicted lodging mask</b><p className="text-sm text-emerald-100/65">Demo overlay visualization</p></div></div><div className="grid gap-4 sm:grid-cols-2">{[['Lodging Area',result.lodgingArea],['Confidence',result.confidence],['Model',result.model],['Risk',result.risk]].map(([a,b])=><div className="rounded-2xl bg-field-950/55 p-4"><p className="text-sm text-emerald-100/60">{a}</p><b className="text-xl">{b}</b></div>)}</div><p className="rounded-2xl bg-wheat-400/10 p-4 text-sm text-wheat-100">This is a demo segmentation result. Connect a real LW-U2SNet/PyTorch checkpoint for production inference.</p></motion.div>}</div>
 </div>
}
