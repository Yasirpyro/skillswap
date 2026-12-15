'use client';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useRef, useState } from 'react';
import { ArrowDownUp, ArrowLeft, ArrowRight, ArrowUpRight, Search, SlidersHorizontal, UserPlus, X } from 'lucide-react';
import { useStore } from './store';
import { Avatar, EmptyState, ScoreBreakdown, SkillArt, SkillPair, Status } from './ui';
import { matchStudents, rankStudents } from '@/lib/matching';
import { sendRequest } from '@/lib/exchanges';
import Dashboard from './dashboard';
import MissionView from './mission-view';
import Portfolio from './portfolio';
import CreateProfile from './create-profile';

const appNavigation = [
  { href: '/discover', label: 'Discover' },
  { href: '/dashboard', label: 'Dashboard' },
  { href: '/portfolio', label: 'Portfolio' },
];

export default function SkillSwapApp() {
  const path = usePathname();
  const router = useRouter();
  const { data, update, message, error, clearMessage, reset } = useStore();
  const you = data.students.find(student => student.id === data.currentId)!;
  const [confirmReset, setConfirmReset] = useState(false);
  const resetTrigger = useRef<HTMLButtonElement>(null);

  function switchStudent(id: string) {
    if (update(current => ({ ...current, currentId: id }), 'Student switched.')) {
      router.push('/dashboard');
    }
  }

  function closeResetConfirmation() {
    setConfirmReset(false);
    resetTrigger.current?.focus();
  }

  let page = <Discover key={you.id} />;
  if (path.startsWith('/students/')) page = <StudentDetail id={path.split('/')[2]} />;
  if (path.startsWith('/missions/')) page = <MissionView id={path.split('/')[2]} />;
  if (path === '/dashboard') page = <Dashboard />;
  if (path === '/portfolio') page = <Portfolio />;
  if (path === '/profile/new') page = <CreateProfile />;

  return (
    <div className="app-stage">
      <a className="skip-link" href="#main">Skip to content</a>
      <header className="app-header app-header-with-profile">
        <Link className="brand" href="/" aria-label="SkillSwap home">
          <span className="brand-mark"><ArrowDownUp size={23} aria-hidden="true" /></span>
          SkillSwap<span className="brand-dot">.</span>
        </Link>
        <nav aria-label="Main navigation">
          {appNavigation.map(({ href, label }) => (
            <Link key={href} href={href} aria-current={path === href ? 'page' : undefined}>
              {label}
            </Link>
          ))}
        </nav>
        <div className="identity">
          <Link aria-label="View your profile" href={`/students/${you.id}`}>
            <Avatar student={you} small />
          </Link>
          <label>
            <span>Viewing as</span>
            <select aria-label="Current demo student" value={you.id} onChange={event => switchStudent(event.target.value)}>
              {data.students.map(student => <option key={student.id} value={student.id}>{student.name}</option>)}
            </select>
          </label>
        </div>
        {path !== '/profile/new' && (
          <Link className="button create-profile-action" href="/profile/new">
            <UserPlus size={16} aria-hidden="true" /> Create profile
          </Link>
        )}
      </header>
      <main id="main" tabIndex={-1}>
        {error && <div className="notice error" role="alert">{error}</div>}
        {message && (
          <div className="notice" role="status">
            {message}<button aria-label="Dismiss notification" onClick={clearMessage}><X size={16} /></button>
          </div>
        )}
        {page}
        <details className="demo-controls">
          <summary>Local demo controls</summary>
          <p>Profiles and progress stay in this browser. Choose a seeded student above to view the other side of an exchange.</p>
          <div className="demo-reset">
            <button
              className="button secondary"
              ref={resetTrigger}
              aria-expanded={confirmReset}
              aria-controls="reset-demo-confirmation"
              onClick={() => setConfirmReset(open => !open)}
            >
              Reset demo data
            </button>
          </div>
          <div id="reset-demo-confirmation" hidden={!confirmReset}>
            <div className="demo-reset">
              <p>Clear all local profiles, requests, and mission progress?</p>
              <button className="button danger" onClick={() => {
                reset();
                closeResetConfirmation();
                router.push('/discover');
              }}>
                Yes, reset demo
              </button>
              <button className="button secondary" onClick={closeResetConfirmation}>Keep my progress</button>
            </div>
          </div>
        </details>
      </main>
      <footer className="app-footer">
        <span>Give a little knowledge. Get a whole new skill.</span>
        <span>Local demo · {data.students.length} students</span>
      </footer>
    </div>
  );
}
function StudentDetail({id}:{id:string}){
 const {data,update}=useStore();const you=data.students.find(s=>s.id===data.currentId)!;const student=data.students.find(s=>s.id===id);
 if(!student)return <EmptyState title="Student not found"><Link className="button" href="/discover">Back to Discover</Link></EmptyState>;
 const match=matchStudents(you,student);const request=data.requests.find(r=>(r.from===you.id&&r.to===id)||(r.from===id&&r.to===you.id));const own=you.id===id;
 return <><Link className="back-link" href="/discover"><ArrowLeft size={15}/> Back to Discover</Link><div className="detail-grid"><section className="profile-cover"><SkillArt student={student}/><div className="profile-name"><Avatar student={student}/><div><h1>{student.name}</h1><p>{student.course}</p></div></div><p className="bio">{student.bio}</p><div className="offer-want"><div><span>Offers</span><strong>{student.offers.map(s=>s.name).join(', ')||'No skills listed'}</strong></div><div><span>Wants to learn</span><strong>{student.wants.map(s=>s.name).join(', ')||'No skills listed'}</strong></div></div><dl className="profile-facts"><div><dt>Availability</dt><dd>{student.availability?.join(', ')||'Not provided'}</dd></div><div><dt>Learning style</dt><dd>{student.style||'Not provided'}</dd></div><div><dt>Learning goal</dt><dd>{student.goal||'Not provided'}</dd></div></dl></section>{own?<aside className="match-panel"><h2>Your side of the swap.</h2><p className="bio">This is your student profile. Explore Discover to find someone to exchange skills with.</p><Link className="button" href="/discover">Find a skill swap <ArrowRight size={16}/></Link></aside>:<aside className="match-panel"><h2>{match.reciprocal?'A little give. A little grow.':'Explore this exchange.'}</h2><SkillPair teach={match.teach} learn={match.learn}/><div className="score-heading"><span>Compatibility</span><strong>{match.score}<small>/100</small></strong></div><p className="match-reason">{match.reason}</p><ScoreBreakdown parts={match.parts}/>{request?<><Status status={request.status}/>{request.missionId?<Link className="button" href={`/missions/${request.missionId}`}>Open mission <ArrowRight size={16}/></Link>:request.status==='pending'&&request.to===you.id?<p className="help-text">This student has sent you a request. Review it in your dashboard.</p>:<p className="help-text">{request.status==='pending'?'Your request is waiting for a response.':'This exchange request has been reviewed.'}</p>}</>:<button className="button" onClick={()=>update(d=>sendRequest(d,id),'Exchange request sent. Switch to the recipient to review it.')}>Send request <ArrowUpRight size={17}/></button>}<p className="help-text">Skill for skill. No payments, no subscriptions.</p></aside>}</div></>
}
function Discover(){
 const {data}=useStore();const you=data.students.find(s=>s.id===data.currentId)!;
 const [search,setSearch]=useState('');const [category,setCategory]=useState('All skills');
 const categories=['All skills',...new Set(data.students.flatMap(s=>[...s.offers,...s.wants].map(skill=>skill.category)))];
 const ranked=rankStudents(you,data.students);
 const results=ranked.filter(({student})=>[student.name,...student.offers.map(s=>s.name),...student.wants.map(s=>s.name)].join(' ').toLowerCase().includes(search.trim().toLowerCase())&&(category==='All skills'||[...student.offers,...student.wants].some(skill=>skill.category===category)));
 return <><section className="discover-intro"><div><h1>Your next skill.<br/>Someone's <span>superpower.</span></h1><p>Good things happen when we learn from each other.<br className="desktop-break"/> Find your person. Trade what you know.</p></div><div className="your-exchange"><span className="exchange-label">YOUR SIDE OF THE SWAP</span><div><span>I can teach</span><strong>{you.offers.map(s=>s.name).join(', ')||'Add an offered skill'}</strong></div><ArrowDownUp size={19}/><div><span>I want to learn</span><strong>{you.wants.map(s=>s.name).join(', ')||'Add a desired skill'}</strong></div><span className="exchange-note">No money. Just a little give and take.</span></div></section>
 <section aria-label="Student marketplace"><div className="market-toolbar"><label className="search-field"><Search size={19}/><input placeholder="Search a skill or a name" aria-label="Search students by name or skill" value={search} onChange={e=>setSearch(e.target.value)}/>{search&&<button aria-label="Clear search" onClick={()=>setSearch('')}><X size={16}/></button>}</label><span className="market-count">{results.length} people to learn with</span></div><div className="filter-row"><SlidersHorizontal size={17}/><div className="filters" aria-label="Filter by skill category">{categories.map(c=><button key={c} className={c===category?'selected':''} aria-pressed={c===category} onClick={()=>setCategory(c)}>{c}</button>)}</div></div>
 <div className="results-heading"><h2>A skill for a skill.</h2><span>Reciprocal matches first <ArrowDownUp size={14}/></span></div>
 {results.length?<div className="student-grid">{results.map(({student,match})=><article className="student-card" key={student.id}><SkillArt student={student}/><div className="student-content"><div className="student-identity"><Avatar student={student} small/><div><h3>{student.name}</h3><p>{student.course}</p></div>{match.reciprocal&&<span className="reciprocal" title="You both offer what the other wants"><ArrowDownUp size={12}/> Mutual fit</span>}</div><div className="offer-want"><div><span>Offers</span><strong>{student.offers.map(s=>s.name).join(', ')||'No skill listed'}</strong></div><div><span>Wants to learn</span><strong>{student.wants.map(s=>s.name).join(', ')||'No skill listed'}</strong></div></div><div className="score-heading"><span>Compatibility</span><strong>{match.score}<small>/100</small></strong></div><p className="match-reason">{match.reason}</p><ScoreBreakdown parts={match.parts}/><Link className="card-action" href={`/students/${student.id}`}>View exchange <ArrowUpRight size={18}/></Link></div></article>)}</div>:<EmptyState title="No students found"><p>Try another name or skill, or clear your filters.</p><button className="button secondary" onClick={()=>{setSearch('');setCategory('All skills')}}>Clear filters</button></EmptyState>}
 </section></>
}

