'use client';
import { ArrowDownUp, ArrowRight, Braces, Camera, Check, Clapperboard, Code2, Palette, Megaphone, PenLine, Sparkles } from 'lucide-react';
import type { Student } from '@/lib/model';
import type { ScorePart } from '@/lib/matching';
export function Avatar({student,small=false}:{student:Student;small?:boolean}){return <span className={`avatar ${student.color} ${small?'small':''}`} aria-hidden="true">{student.initials}</span>}
export function SkillArt({student}:{student:Student}) {
 const name=student.offers[0]?.name??'Your next skill';const category=student.offers[0]?.category;
 const Icon=category==='Development'?Code2:category==='Design'?Palette:category==='Media'?(name==='Photography'?Camera:Clapperboard):category==='Marketing'?Megaphone:PenLine;
 return <div className={`skill-art ${student.color}`} aria-hidden="true"><span className="art-caption">A LITTLE OF WHAT I KNOW</span><div className="art-object"><Icon size={52} strokeWidth={1.5}/><strong>{name}</strong><span>{category==='Development'?'make something work.':category==='Design'?'make something feel.':category==='Media'?'see things differently.':'give an idea a voice.'}</span></div><span className="art-seal"><Sparkles size={15}/></span><span className="art-dots"><i/><i/><i/></span></div>
}
export function ScoreBreakdown({parts}:{parts:ScorePart[]}){return <dl className="score-breakdown">{parts.map(part=><div key={part.label}><dt>{part.label}<span>{part.reason}</span></dt><dd>{part.points}<span>/{part.max}</span></dd></div>)}</dl>}
export function SkillPair({teach,learn}:{teach?:string;learn?:string}){return <div className="skill-pair"><div><span>You teach</span><strong>{teach??'No shared skill yet'}</strong></div><ArrowDownUp size={19}/><div><span>You learn</span><strong>{learn??'No shared skill yet'}</strong></div></div>}
export function Status({status}:{status:string}){return <span className={`status ${status}`}>{status==='completed'?<Check size={13}/>:status==='accepted'?<ArrowDownUp size={13}/>:null}{status.charAt(0).toUpperCase()+status.slice(1)}</span>}
export function EmptyState({title,children}:{title:string;children:React.ReactNode}){return <div className="empty-state"><Braces size={32}/><h2>{title}</h2><div>{children}</div></div>}
export { ArrowRight };

