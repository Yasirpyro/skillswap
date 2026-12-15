import { z } from 'zod';
export const missionInputSchema=z.object({teach:z.string().trim().min(1).max(80),learn:z.string().trim().min(1).max(80)}).strict();
export const missionContentSchema=z.object({title:z.string().trim().min(5).max(160),sessions:z.array(z.object({title:z.string().trim().min(5).max(140),exercise:z.string().trim().min(20).max(1000)}).strict()).length(4),deliverable:z.string().trim().min(20).max(1000)}).strict();
export type MissionContent=z.infer<typeof missionContentSchema>;
