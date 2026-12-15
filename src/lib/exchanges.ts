import type { AppData } from './model';
export function sendRequest(data:AppData,to:string):AppData {
 if(to===data.currentId)throw new Error('You cannot request an exchange with yourself.');
 if(!data.students.some(s=>s.id===to))throw new Error('This student is no longer available.');
 if(data.requests.some(r=>(r.from===data.currentId&&r.to===to)||(r.to===data.currentId&&r.from===to)))throw new Error('An exchange request already exists for this pair.');
 return {...data,requests:[...data.requests,{id:crypto.randomUUID(),from:data.currentId,to,status:'pending',createdAt:new Date().toISOString()}]};
}
export function reviewRequest(data:AppData,id:string,status:'accepted'|'rejected'):AppData {
 const request=data.requests.find(r=>r.id===id);
 if(!request||request.to!==data.currentId||request.status!=='pending')throw new Error('Only the recipient can review a pending request.');
 return {...data,requests:data.requests.map(r=>r.id===id?{...r,status}:r)};
}
