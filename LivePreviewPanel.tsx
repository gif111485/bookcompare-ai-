'use client';
import { ReactNode, useEffect, useMemo, useState } from 'react';
export function LivePreviewPanel({ children, preview, title='Live Preview' }: { children: ReactNode; preview: ReactNode; title?: string }) {
  const [mode,setMode]=useState<'desktop'|'mobile'>('desktop'); const [tick,setTick]=useState(0);
  useEffect(()=>{setTick(t=>t+1)},[preview]);
  const width=mode==='desktop'?'100%':'390px';
  return <main className="grid min-h-screen grid-cols-1 lg:grid-cols-[60%_40%]">
    <section className="min-w-0 p-4 lg:p-8">{children}</section>
    <aside className="sticky top-0 hidden h-screen border-l bg-slate-100 p-4 lg:block" aria-label="Panel live preview">
      <div className="mb-3 flex items-center justify-between"><div><p className="text-xs uppercase tracking-wider text-slate-500">{title}</p><b>Podgląd aplikacji</b></div><div className="rounded-xl bg-white p-1"><button onClick={()=>setMode('desktop')} className={`rounded-lg px-3 py-1 text-xs ${mode==='desktop'?'bg-slate-900 text-white':''}`}>Desktop</button><button onClick={()=>setMode('mobile')} className={`rounded-lg px-3 py-1 text-xs ${mode==='mobile'?'bg-slate-900 text-white':''}`}>Mobile</button></div></div>
      <div className="mx-auto h-[calc(100vh-88px)] overflow-hidden rounded-3xl border bg-white shadow-soft transition-all" style={{width}} key={tick}>
        <div className="flex h-8 items-center gap-2 border-b bg-slate-50 px-4"><span className="h-2 w-2 rounded-full bg-red-400"/><span className="h-2 w-2 rounded-full bg-amber-400"/><span className="h-2 w-2 rounded-full bg-green-400"/><span className="ml-2 text-xs text-slate-400">embedded preview</span></div>
        <div className="h-full overflow-auto p-4 scale-95 origin-top transition">{preview}</div>
      </div>
    </aside>
  </main>;
}
