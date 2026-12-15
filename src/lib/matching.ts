import type { Student } from './model';
export type ScorePart = { label: string; points: number; max: number; reason: string };
const key = (value: string) => value.trim().toLowerCase();
export function matchStudents(you: Student, other: Student) {
 const teach = you.offers.find(offer => other.wants.some(want => key(want.name) === key(offer.name)));
 const learn = other.offers.find(offer => you.wants.some(want => key(want.name) === key(offer.name)));
 const desiredByOther = other.wants.find(want => teach && key(want.name) === key(teach.name));
 const desiredByYou = you.wants.find(want => learn && key(want.name) === key(learn.name));
 const levelEvidence = Boolean(teach && learn && desiredByOther && desiredByYou && teach.level > 0 && learn.level > 0 && desiredByOther.level > 0 && desiredByYou.level > 0);
 const levelFit = levelEvidence && teach!.level >= desiredByOther!.level && learn!.level >= desiredByYou!.level;
 const overlap = you.availability?.filter(slot => other.availability?.includes(slot)) ?? [];
 const goalEvidence = Boolean(you.goal && other.goal);
 const styleEvidence = Boolean(you.style && other.style);
 const parts: ScorePart[] = [
  {label:'You can teach them',points:teach?30:0,max:30,reason:teach?teach.name:'No matching offered skill'},
  {label:'They can teach you',points:learn?30:0,max:30,reason:learn?learn.name:'No matching desired skill'},
  {label:'Proficiency fit',points:levelFit?15:0,max:15,reason:!levelEvidence?'Comparable skill levels not provided':levelFit?'Both can teach the requested level':'Requested level exceeds offered level'},
  {label:'Shared availability',points:overlap.length?10:0,max:10,reason:!you.availability?.length||!other.availability?.length?'Availability not provided':overlap.length?overlap.join(', '):'No shared time recorded'},
  {label:'Learning goal',points:goalEvidence&&key(you.goal!)===key(other.goal!)?10:0,max:10,reason:!goalEvidence?'Learning goal not provided':key(you.goal!)===key(other.goal!)?you.goal!:'Different learning goals'},
  {label:'Learning style',points:styleEvidence&&key(you.style!)===key(other.style!)?5:0,max:5,reason:!styleEvidence?'Learning style not provided':key(you.style!)===key(other.style!)?you.style!:'Different learning styles'}
 ];
 return {score:parts.reduce((sum,part)=>sum+part.points,0),reciprocal:Boolean(teach&&learn),teach:teach?.name,learn:learn?.name,parts,reason:teach&&learn?`You teach ${teach.name}. They teach ${learn.name}. You both offer what the other wants to learn.`:learn?`They can teach you ${learn.name}. Your offered skills do not meet their learning goals yet.`:teach?`You can teach them ${teach.name}. They do not offer your desired skill yet.`:'Your offered and desired skills do not overlap yet.'};
}
export function rankStudents(you: Student, students: Student[]) {
 return students.filter(student=>student.id!==you.id).map(student=>({student,match:matchStudents(you,student)})).sort((a,b)=>Number(b.match.reciprocal)-Number(a.match.reciprocal)||b.match.score-a.match.score||a.student.name.localeCompare(b.student.name));
}
