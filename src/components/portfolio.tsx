'use client';
import Link from 'next/link';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { useStore } from './store';
import { EmptyState, Status } from './ui';
export default function Portfolio(){
 const {data}=useStore();const entries=data.portfolio.filter(e=>e.studentId===data.currentId);
 return <><div className="page-heading"><div><h1>Look what you learned.</h1><p>Your skill exchanges. Your shared achievements.</p></div><Link className="button secondary" href="/discover">Keep growing <ArrowRight size={16}/></Link></div>{entries.length?<div className="mission-grid">{entries.map(entry=>{const mission=data.missions.find(m=>m.id===entry.missionId)!;const partner=data.students.find(s=>s.id===entry.partnerId)!;return <article className="portfolio-card" key={entry.id}><div className="portfolio-cover"><span>SKILL FOR SKILL · COMPLETED EXCHANGE</span><strong>{entry.taught}<br/>&amp; {entry.learned}</strong><span>{new Date(entry.completedAt).toLocaleDateString('en-GB',{day:'numeric',month:'short',year:'numeric',timeZone:'Asia/Karachi'})}</span></div><Status status="completed"/><h2>{mission.title}</h2><p>Learned <strong>{entry.learned}</strong> · Taught <strong>{entry.taught}</strong></p><p>Exchanged with {partner.name}</p><p>{mission.deliverable}</p><Link className="card-action" href={`/missions/${mission.id}`}>View completed mission <ArrowUpRight size={17}/></Link></article>})}</div>:<EmptyState title="Your next skill has a home here."><p>Your first completed mission will appear here. Find a partner and make something worth sharing.</p><Link className="button" href="/discover">Find a skill swap <ArrowRight size={16}/></Link></EmptyState>}</>
}
