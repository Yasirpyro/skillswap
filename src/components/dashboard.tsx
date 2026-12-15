'use client';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { useStore } from './store';
import { Avatar, EmptyState, Status } from './ui';
import { reviewRequest } from '@/lib/exchanges';
import { acceptAndCreateMission } from '@/lib/missions';
import type { ExchangeRequest } from '@/lib/model';
import { matchStudents } from '@/lib/matching';
import { missionContentSchema } from '@/lib/ai-schema';
export default function Dashboard(){
 const {data,update}=useStore();const id=data.currentId;const requests=data.requests.filter(r=>r.from===id||r.to===id);const incoming=requests.filter(r=>r.to===id&&r.status==='pending');const outgoing=requests.filter(r=>r.from===id&&r.status==='pending');const history=requests.filter(r=>r.status!=='pending');
 async function accept(request:ExchangeRequest){
  if(!update(d=>acceptAndCreateMission(d,request.id),'Exchange accepted. Your learning plan is ready.'))return;
  const from=data.students.find(s=>s.id===request.from)!;const to=data.students.find(s=>s.id===request.to)!;const match=matchStudents(from,to);
  try{
   const response=await fetch('/api/mission',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({teach:match.teach??from.offers[0]?.name,learn:match.learn??to.offers[0]?.name}),signal:AbortSignal.timeout(12000)});
   const result=await response.json();if(result.source!=='gemini')return;const content=missionContentSchema.parse(result.content);
   update(d=>{const mission=d.missions.find(m=>m.requestId===request.id);if(!mission||mission.completedAt||mission.sessions.some(s=>s.completed)||mission.source!=='template')return d;return {...d,missions:d.missions.map(m=>m.id===mission.id?{...m,title:content.title,deliverable:content.deliverable,source:'gemini',sessions:m.sessions.map((s,index)=>({...s,title:content.sessions[index].title,exercise:content.sessions[index].exercise}))}:m)}});
  }catch{/* The saved local plan stays usable on every AI failure. */}
 }
 function row(request:ExchangeRequest,actions=false){const partner=data.students.find(s=>s.id===(request.from===id?request.to:request.from))!;return <div className="request-row" key={request.id}><Avatar student={partner}/><div className="request-info"><h3>{partner.name}</h3><p>{request.to===id?'Incoming':'Outgoing'} · {partner.offers.map(s=>s.name).join(', ')} for {partner.wants.map(s=>s.name).join(', ')}</p></div><div className="request-actions">{actions?<><button className="button" onClick={()=>accept(request)}>Accept request</button><button className="button secondary" onClick={()=>update(d=>reviewRequest(d,request.id,'rejected'),'Request rejected.')}>Reject</button></>:<><Status status={request.status}/>{request.missionId&&<Link className="button secondary" href={`/missions/${request.missionId}`}>Open mission <ArrowRight size={15}/></Link>}</>}</div></div>}
 return <><div className="page-heading"><div><h1>A little give. A lot of growth.</h1><p>Your conversations start here. Your skills go further.</p></div><Link className="button secondary" href="/discover">Find a skill swap <ArrowRight size={16}/></Link></div><section><div className="section-heading"><h2>Incoming requests</h2><span>{incoming.length} pending</span></div>{incoming.length?<div className="request-list">{incoming.map(r=>row(r,true))}</div>:<EmptyState title="All caught up"><p>New exchange requests will appear here.</p></EmptyState>}</section><section><div className="section-heading"><h2>Sent requests</h2><span>{outgoing.length} waiting</span></div>{outgoing.length?<div className="request-list">{outgoing.map(r=>row(r))}</div>:<p className="help-text">No requests waiting for a response. <Link className="text-link" href="/discover">Explore students</Link></p>}</section>{history.length>0&&<section><div className="section-heading"><h2>Your exchanges</h2><span>{history.length} reviewed</span></div><div className="request-list">{history.map(r=>row(r))}</div></section>}</>
}


