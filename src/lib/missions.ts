import type { AppData, ExchangeRequest, Mission, Student } from './model';
import { matchStudents } from './matching.ts';
import { reviewRequest } from './exchanges.ts';

export function createTemplate(request:ExchangeRequest,from:Student,to:Student):Mission{
 const match=matchStudents(from,to);const teach=match.teach??from.offers[0]?.name??'Shared practice';const learn=match.learn??to.offers[0]?.name??'Shared practice';
 const sessions=[{teacher:from,learner:to,skill:teach},{teacher:to,learner:from,skill:learn}].flatMap(({teacher,learner,skill},direction)=>[
  {id:`${request.id}-${direction}-1`,teacherId:teacher.id,learnerId:learner.id,title:`Get comfortable with ${skill}`,exercise:`${teacher.name.split(' ')[0]} demonstrates one core ${skill} technique. ${learner.name.split(' ')[0]} repeats it independently, then explains the steps in their own words. Save a short practice example.`,completed:false},
  {id:`${request.id}-${direction}-2`,teacherId:teacher.id,learnerId:learner.id,title:`Make something with ${skill}`,exercise:`Use ${skill} to create a small original piece. Review it together, improve one specific detail, and write three notes about what you learned.`,completed:false}
 ]);
 return {id:`mission-${request.id}`,requestId:request.id,title:`A little ${teach}. A little ${learn}.`,sessions,deliverable:`A shared project folder with one ${teach} practice piece, one ${learn} practice piece, and a short reflection from each student.`,source:'template'};
}
export function acceptAndCreateMission(data:AppData,id:string):AppData{
 const accepted=reviewRequest(data,id,'accepted');const request=accepted.requests.find(r=>r.id===id)!;const from=data.students.find(s=>s.id===request.from)!;const to=data.students.find(s=>s.id===request.to)!;
 const mission=createTemplate(request,from,to);
 return {...accepted,requests:accepted.requests.map(r=>r.id===id?{...r,missionId:mission.id}:r),missions:[...accepted.missions,mission]};
}
export function markSession(data:AppData,missionId:string,sessionId:string):AppData{
 const mission=data.missions.find(m=>m.id===missionId);const request=data.requests.find(r=>r.id===mission?.requestId);
 if(!mission||!request||![request.from,request.to].includes(data.currentId)||request.status!=='accepted'||mission.completedAt)throw new Error('Only participants can update an active mission.');
 if(!mission.sessions.some(s=>s.id===sessionId))throw new Error('Session not found.');
 return {...data,missions:data.missions.map(m=>m.id===missionId?{...m,sessions:m.sessions.map(s=>s.id===sessionId?{...s,completed:true}:s)}:m)};
}
export function completeMission(data:AppData,missionId:string):AppData{
 const mission=data.missions.find(m=>m.id===missionId);const request=data.requests.find(r=>r.id===mission?.requestId);
 if(!mission||!request||![request.from,request.to].includes(data.currentId))throw new Error('This mission is not available to you.');
 if(mission.completedAt)return data;
 if(request.status!=='accepted'||mission.sessions.length!==4||!mission.sessions.every(s=>s.completed))throw new Error('Complete all four sessions before finishing this mission.');
 const completedAt=new Date().toISOString();
 const a=data.students.find(s=>s.id===request.from)!;const b=data.students.find(s=>s.id===request.to)!;const match=matchStudents(a,b);const taught=match.teach??a.offers[0]?.name??'Shared practice';const learned=match.learn??b.offers[0]?.name??'Shared practice';
 return {...data,requests:data.requests.map(r=>r.id===request.id?{...r,status:'completed'}:r),missions:data.missions.map(m=>m.id===missionId?{...m,completedAt}:m),portfolio:[...data.portfolio,...[{studentId:a.id,partnerId:b.id,taught,learned},{studentId:b.id,partnerId:a.id,taught:learned,learned:taught}].map(entry=>({...entry,id:`${missionId}-${entry.studentId}`,missionId,completedAt}))]};
}
