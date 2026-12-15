'use client';
import { createContext, useContext, useEffect, useRef, useState } from 'react';
import type { AppData } from '@/lib/model';
import { readData, saveData } from '@/lib/model';
import { initialData } from '@/lib/seed';

type Store = { data: AppData; update: (change: (data: AppData) => AppData, message?: string) => boolean; message: string; error: string; clearMessage: () => void; reset: () => void };
const Context = createContext<Store | null>(null);
export function StoreProvider({children}:{children:React.ReactNode}) {
 const [data,setData]=useState<AppData|null>(null); const live=useRef<AppData|null>(null);
 const [message,setMessage]=useState(''); const [error,setError]=useState('');
 useEffect(()=>{try{const saved=readData(initialData);live.current=saved;setData(saved)}catch(e){setError(e instanceof Error?e.message:'Your saved demo could not be opened.')}},[]);
 function update(change:(data:AppData)=>AppData,note='') {
  if(!live.current)return false;
  try{const next=change(live.current);saveData(next);live.current=next;setData(next);setError('');setMessage(note);return true}
  catch(e){setError(e instanceof Error?e.message:'Progress could not be saved. Please retry.');return false}
 }
 function reset(){try{const next=initialData();saveData(next);live.current=next;setData(next);setError('');setMessage('Demo reset. You are viewing as Ayaan.')}catch{setError('Browser storage is unavailable. Allow local storage and retry.')}}
 if(!data)return <main className="boot"><h1>SkillSwap<span>.</span></h1>{error?<><p role="alert">{error}</p><button className="button" onClick={reset}>Reset local demo</button></>:<p>Opening your exchange workspace…</p>}</main>;
 return <Context.Provider value={{data,update,message,error,clearMessage:()=>setMessage(''),reset}}>{children}</Context.Provider>;
}
export function useStore(){const store=useContext(Context);if(!store)throw new Error('Missing SkillSwap provider');return store}
