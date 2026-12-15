export type Skill = { name: string; category: string; level: number };
export type Student = { id: string; name: string; initials: string; course: string; bio: string; offers: Skill[]; wants: Skill[]; availability?: string[]; goal?: string; style?: string; color: string };
export type ExchangeRequest = { id: string; from: string; to: string; status: 'pending' | 'accepted' | 'rejected' | 'completed'; createdAt: string; missionId?: string };
export type Session = { id: string; teacherId: string; learnerId: string; title: string; exercise: string; completed: boolean };
export type Mission = { id: string; requestId: string; title: string; sessions: Session[]; deliverable: string; completedAt?: string; source: 'template' | 'gemini' };
export type PortfolioEntry = { id: string; missionId: string; studentId: string; partnerId: string; learned: string; taught: string; completedAt: string };
export type AppData = { version: 1; students: Student[]; requests: ExchangeRequest[]; missions: Mission[]; portfolio: PortfolioEntry[]; currentId: string };
export const STORAGE_KEY = 'skillswap.demo.v1';

const record = (value: unknown): value is Record<string, unknown> => typeof value === 'object' && value !== null && !Array.isArray(value);
const text = (value: unknown): value is string => typeof value === 'string';
const id = (value: unknown): value is string => text(value) && value.trim().length > 0;
const optionalText = (value: unknown) => value === undefined || text(value);
const textList = (value: unknown): value is string[] => Array.isArray(value) && value.every(text);
const date = (value: unknown) => text(value) && Number.isFinite(Date.parse(value));
const uniqueIds = (values: { id: string }[]) => new Set(values.map(value => value.id)).size === values.length;

function isSkill(value: unknown): value is Skill {
  return record(value) && id(value.name) && id(value.category) && typeof value.level === 'number' && Number.isFinite(value.level) && value.level >= 0;
}
function isStudent(value: unknown): value is Student {
  return record(value) && id(value.id) && id(value.name) && text(value.initials) && text(value.course) && text(value.bio) && text(value.color)
    && Array.isArray(value.offers) && value.offers.every(isSkill) && Array.isArray(value.wants) && value.wants.every(isSkill)
    && (value.availability === undefined || textList(value.availability)) && optionalText(value.goal) && optionalText(value.style);
}
function isRequest(value: unknown): value is ExchangeRequest {
  return record(value) && id(value.id) && id(value.from) && id(value.to) && value.from !== value.to
    && ['pending', 'accepted', 'rejected', 'completed'].includes(value.status as string) && date(value.createdAt) && optionalText(value.missionId);
}
function isSession(value: unknown): value is Session {
  return record(value) && id(value.id) && id(value.teacherId) && id(value.learnerId) && value.teacherId !== value.learnerId
    && text(value.title) && text(value.exercise) && typeof value.completed === 'boolean';
}
function isMission(value: unknown): value is Mission {
  return record(value) && id(value.id) && id(value.requestId) && text(value.title) && text(value.deliverable)
    && ['template', 'gemini'].includes(value.source as string) && (value.completedAt === undefined || date(value.completedAt))
    && Array.isArray(value.sessions) && value.sessions.length === 4 && value.sessions.every(isSession) && uniqueIds(value.sessions);
}
function isEntry(value: unknown): value is PortfolioEntry {
  return record(value) && id(value.id) && id(value.missionId) && id(value.studentId) && id(value.partnerId)
    && text(value.learned) && text(value.taught) && date(value.completedAt);
}
/** Reject a broken snapshot before a view can dereference nested demo data. */
export function isAppData(value: unknown): value is AppData {
  if (!record(value) || value.version !== 1 || !id(value.currentId)
    || !Array.isArray(value.students) || !value.students.length || !value.students.every(isStudent) || !uniqueIds(value.students)
    || !Array.isArray(value.requests) || !value.requests.every(isRequest) || !uniqueIds(value.requests)
    || !Array.isArray(value.missions) || !value.missions.every(isMission) || !uniqueIds(value.missions)
    || !Array.isArray(value.portfolio) || !value.portfolio.every(isEntry) || !uniqueIds(value.portfolio)) return false;

  const students = new Set(value.students.map(student => student.id));
  const requests = new Map(value.requests.map(request => [request.id, request]));
  const missions = new Map(value.missions.map(mission => [mission.id, mission]));
  if (!students.has(value.currentId)) return false;
  if (!value.requests.every(request => students.has(request.from) && students.has(request.to)
    && (request.missionId === undefined || missions.get(request.missionId)?.requestId === request.id))) return false;
  if (!value.missions.every(mission => {
    const request = requests.get(mission.requestId);
    return request && request.missionId === mission.id && ['accepted', 'completed'].includes(request.status)
      && mission.sessions.every(session => [request.from, request.to].includes(session.teacherId) && [request.from, request.to].includes(session.learnerId));
  })) return false;
  return value.portfolio.every(entry => {
    const mission = missions.get(entry.missionId);
    const request = mission && requests.get(mission.requestId);
    return mission?.completedAt && request?.status === 'completed' && students.has(entry.studentId) && students.has(entry.partnerId)
      && entry.studentId !== entry.partnerId && [request.from, request.to].includes(entry.studentId) && [request.from, request.to].includes(entry.partnerId);
  });
}
export function saveData(data: AppData) { window.localStorage.setItem(STORAGE_KEY, JSON.stringify(data)); }
export function readData(fallback: () => AppData): AppData {
  const raw = window.localStorage.getItem(STORAGE_KEY);
  if (!raw) return fallback();
  try {
    const value = JSON.parse(raw);
    if (!isAppData(value)) throw new Error('Invalid saved demo');
    return value;
  } catch { throw new Error('Saved demo data could not be read. Reset the demo to start again.'); }
}
