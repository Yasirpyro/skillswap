"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, type CSSProperties } from "react";
import {
  ArrowDown,
  ArrowDownUp,
  ArrowRight,
  ArrowUpRight,
  Check,
  Code2,
  Camera,
  Clapperboard,
  Megaphone,
  MoveUpRight,
  Palette,
  PenLine,
} from "lucide-react";
import { useStore } from "./store";
import { seedStudents } from "@/lib/seed";
import type { Student } from "@/lib/model";
import "./cinematic-journey.css";

const seedIds = new Set(seedStudents.map((student) => student.id));
const sourceLabel = (student: Student) =>
  seedIds.has(student.id) ? "Demo student" : "Local profile";

function ProfileArtwork({
  student,
  compact = false,
}: {
  student: Student;
  compact?: boolean;
}) {
  const skill = student.offers[0];
  const Icon =
    skill?.category === "Development"
      ? Code2
      : skill?.category === "Design"
        ? Palette
        : skill?.category === "Media"
          ? skill.name === "Photography"
            ? Camera
            : Clapperboard
          : skill?.category === "Marketing"
            ? Megaphone
            : PenLine;
  return (
    <div
      className={`j-art j-tone-${student.color} ${compact ? "j-art-compact" : ""}`}
    >
      <span className="j-art-signature">{student.initials}</span>
      <div className="j-art-shape" aria-hidden="true">
        <span />
        <span />
        <span />
      </div>
      <Icon className="j-art-icon" strokeWidth={1.3} />
      <strong>{skill?.name ?? "Something to share"}</strong>
      <span className="j-art-small">A little of what I know.</span>
    </div>
  );
}

function Fan({ students }: { students: Student[] }) {
  const midpoint = (students.length - 1) / 2;
  const smallMidpoint = (Math.min(3, students.length) - 1) / 2;
  return (
    <div className="j-fan" aria-hidden="true">
      <div className="j-fan-floor" />
      {students.map((student, index) => (
        <div
          key={student.id}
          className={`j-fan-card ${index >= 3 ? "j-fan-extra" : ""}`}
          style={
            {
              "--j-x": `${(index - midpoint) * 83}px`,
              "--j-y": `${Math.abs(index - midpoint) * 14}px`,
              "--j-rotation": `${(index - midpoint) * 3}deg`,
              "--j-small-x": `${(index - smallMidpoint) * 67}px`,
              "--j-small-y": `${Math.abs(index - smallMidpoint) * 12}px`,
              "--j-small-rotation": `${(index - smallMidpoint) * 4}deg`,
              "--j-delay": `${index * 75}ms`,
              zIndex: index + 1,
            } as CSSProperties
          }
        >
          {(index === 0 || index === students.length - 1) && (
            <span
              className={`j-name-bubble ${index === 0 ? "j-bubble-left" : ""}`}
            >
              {student.name.split(" ")[0]}
            </span>
          )}
          <ProfileArtwork student={student} />
          <div className="j-fan-identity">
            <strong>{student.name}</strong>
            <span>{sourceLabel(student)}</span>
          </div>
        </div>
      ))}
      <span className="j-fan-note">
        <ArrowDownUp size={15} /> Different talents. Same curiosity.
      </span>
    </div>
  );
}

function CommunityRow({
  students,
  lower = false,
}: {
  students: Student[];
  lower?: boolean;
}) {
  const midpoint = (students.length - 1) / 2;
  return (
    <div
      className={`j-orbit-row ${lower ? "j-orbit-lower" : "j-orbit-upper"}`}
      aria-hidden="true"
    >
      {students.map((student, index) => (
        <div
          className="j-orbit-profile"
          key={student.id}
          style={
            {
              "--j-rest-y": `${(lower ? -1 : 1) * Math.abs(index - midpoint) * 19}px`,
              "--j-rotation": `${(index - midpoint) * (lower ? -2 : 2)}deg`,
            } as CSSProperties
          }
        >
          <ProfileArtwork student={student} compact />
          <span>{student.name.split(" ")[0]}</span>
        </div>
      ))}
    </div>
  );
}

export default function CinematicJourney() {
  const { data } = useStore();
  const root = useRef<HTMLDivElement>(null);
  const community = useRef<HTMLElement>(null);
  const ordered = useMemo(
    () => [
      ...data.students.filter((student) => !seedIds.has(student.id)),
      ...data.students.filter((student) => seedIds.has(student.id)),
    ],
    [data.students],
  );
  const profiles = ordered.slice(0, 12);
  const split = Math.ceil(profiles.length / 2);
  const demoCount = data.students.filter((student) =>
    seedIds.has(student.id),
  ).length;
  const localCount = data.students.length - demoCount;
  const ayaan = data.students.find((student) => student.id === "ayaan");
  const sara = data.students.find((student) => student.id === "sara");

  useEffect(() => {
    const stage = root.current;
    const scene = community.current;
    if (!stage || !scene) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const wide = window.matchMedia("(min-width: 700px)");
    let frame = 0;
    let active = false;
    let disposed = false;
    const measure = () => {
      frame = 0;
      if (disposed || !active || reduced.matches || !wide.matches) {
        scene.style.setProperty("--j-offset", "0px");
        return;
      }
      const box = scene.getBoundingClientRect();
      const distance = window.innerHeight * 0.75 - box.top;
      const progress = Math.min(
        1,
        Math.max(0, distance / (window.innerHeight * 0.65)),
      );
      scene.style.setProperty(
        "--j-offset",
        `${((1 - progress) * 48).toFixed(2)}px`,
      );
    };
    const requestMeasure = () => {
      if (!frame && !disposed && active) frame = requestAnimationFrame(measure);
    };
    const reveal = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add("j-in-view");
        });
      },
      { threshold: 0.12 },
    );
    stage
      .querySelectorAll("[data-j-reveal]")
      .forEach((element) => reveal.observe(element));
    const visibility = new IntersectionObserver(
      (entries) => {
        active = entries[0]?.isIntersecting ?? false;
        requestMeasure();
      },
      { rootMargin: "80px" },
    );
    visibility.observe(scene);
    window.addEventListener("scroll", requestMeasure, { passive: true });
    window.addEventListener("resize", requestMeasure);
    reduced.addEventListener("change", requestMeasure);
    wide.addEventListener("change", requestMeasure);
    document.fonts.ready.then(requestMeasure);
    return () => {
      disposed = true;
      cancelAnimationFrame(frame);
      reveal.disconnect();
      visibility.disconnect();
      window.removeEventListener("scroll", requestMeasure);
      window.removeEventListener("resize", requestMeasure);
      reduced.removeEventListener("change", requestMeasure);
      wide.removeEventListener("change", requestMeasure);
    };
  }, []);

  return (
    <div className="journey" ref={root}>
      <a className="skip-link" href="#j-main">
        Skip to content
      </a>
      <header className="j-header">
        <Link className="j-brand" href="/" aria-label="SkillSwap home">
          <span>
            <ArrowDownUp size={22} />
          </span>
          SkillSwap<span className="j-brand-dot">.</span>
        </Link>
        <nav className="j-nav" aria-label="Journey navigation">
          <a href="#j-community">Meet the people</a>
          <a href="#j-how">How it works</a>
          <Link href="/discover">
            Explore skills <ArrowUpRight size={14} />
          </Link>
        </nav>
        <Link className="j-nav-action" href="/profile/new">
          Create profile <ArrowUpRight size={15} />
        </Link>
      </header>
      <main id="j-main" className="j-main">
        <section className="j-hero" aria-labelledby="j-title">
          <div className="j-hero-copy">
            <h1 id="j-title">
              Your skills
              <br />
              are your
              <br />
              <span>currency.</span>
            </h1>
            <p>
              You know something worth sharing.
              <br />
              Someone knows what you want to learn.
              <br />
              Good things start with a swap.
            </p>
            <div className="j-hero-actions">
              <Link className="j-button" href="/discover">
                Find your skill swap <ArrowUpRight size={17} />
              </Link>
              <a className="j-subtle-link" href="#j-community">
                Meet your people <ArrowDown size={14} />
              </a>
            </div>
          </div>
          <div className="j-hero-gallery">
            {ordered.length > 0 ? (
              <Fan students={ordered.slice(0, 5)} />
            ) : (
              <div className="j-no-profiles">
                <h2>Every exchange starts with a person.</h2>
                <Link href="/profile/new" className="j-subtle-link">
                  Create your local profile <ArrowRight size={16} />
                </Link>
              </div>
            )}
          </div>
          <div className="j-hero-bottom">
            <span>Teach what you know. Learn what you need.</span>
            <a
              href="#j-community"
              aria-label="Scroll to meet the SkillSwap community"
            >
              <ArrowDown size={18} />
            </a>
            <span>No money. Just a little give and take.</span>
          </div>
        </section>

        <section
          className="j-community"
          id="j-community"
          ref={community}
          aria-labelledby="j-community-title"
        >
          <CommunityRow students={profiles.slice(0, split)} />
          <div className="j-community-copy">
            <span className="j-community-symbol" aria-hidden="true">
              <ArrowDownUp size={23} />
            </span>
            <h2 id="j-community-title">
              You’ll find your
              <br />
              <span>people here.</span>
            </h2>
            <p>
              The person with the skill you need
              <br />
              might be looking for yours.
            </p>
            <span className="j-community-count">
              {demoCount} demo students
              {localCount > 0
                ? ` · ${localCount} local ${localCount === 1 ? "profile" : "profiles"}`
                : " · Make room for your skill"}
            </span>
          </div>
          <CommunityRow students={profiles.slice(split)} lower />
        </section>

        <section className="j-people" aria-label="Student profile links">
          <details>
            <summary>
              Meet{" "}
              {profiles.length === data.students.length
                ? "the"
                : `${profiles.length} of ${data.students.length}`}{" "}
              people in this browser{" "}
              <span>
                <ArrowDown size={16} />
              </span>
            </summary>
            <div className="j-profile-links">
              {profiles.map((student) => (
                <Link key={student.id} href={`/students/${student.id}`}>
                  <span className={`j-person-avatar j-tone-${student.color}`}>
                    {student.initials}
                  </span>
                  <span>
                    <strong>{student.name}</strong>
                    <small>
                      {sourceLabel(student)} · Offers{" "}
                      {student.offers.map((skill) => skill.name).join(", ") ||
                        "no skill listed"}
                    </small>
                  </span>
                  <ArrowUpRight size={17} />
                </Link>
              ))}
            </div>
            <p>
              Demo students are seeded examples. Local profiles are created in
              this browser. This is a local exchange demo, not an authenticated
              global community.
            </p>
          </details>
        </section>

        <section
          className="j-exchange"
          id="j-how"
          aria-labelledby="j-exchange-title"
          data-j-reveal
        >
          <div className="j-exchange-copy">
            <h2 id="j-exchange-title">
              A little of yours.
              <br />
              <span>A little of theirs.</span>
              <br />A whole new skill.
            </h2>
            <p>
              Find a student who wants what you can teach. Send a request,
              accept the exchange, and turn a good match into something you can
              make.
            </p>
            <Link className="j-subtle-link" href="/discover">
              See who you match with <MoveUpRight size={17} />
            </Link>
          </div>
          {ayaan && sara ? (
            <div className="j-demo-exchange">
              <span className="j-demo-label">
                Demo exchange · Python &amp; Graphic Design
              </span>
              <div className="j-demo-person">
                <span className="j-demo-avatar j-tone-lavender">
                  {ayaan.initials}
                </span>
                <div>
                  <strong>{ayaan.name}</strong>
                  <span>Shares Python · Learns Graphic Design</span>
                </div>
                <Code2 size={26} strokeWidth={1.5} />
              </div>
              <div className="j-exchange-bridge">
                <span />
                <span className="j-exchange-arrow">
                  <ArrowDownUp size={22} />
                </span>
                <span />
              </div>
              <div className="j-demo-person">
                <span className="j-demo-avatar j-tone-peach">
                  {sara.initials}
                </span>
                <div>
                  <strong>{sara.name}</strong>
                  <span>Shares Graphic Design · Learns Python</span>
                </div>
                <Palette size={26} strokeWidth={1.5} />
              </div>
              <Link className="j-demo-link" href={`/students/${sara.id}`}>
                Explore this exchange <ArrowRight size={16} />
              </Link>
            </div>
          ) : (
            <div className="j-demo-exchange">
              <h3>Your next exchange starts in Discover.</h3>
              <Link className="j-subtle-link" href="/discover">
                Browse real profiles <ArrowRight size={16} />
              </Link>
            </div>
          )}
        </section>

        <section
          className="j-finish"
          aria-labelledby="j-finish-title"
          data-j-reveal
        >
          <div>
            <h2 id="j-finish-title">
              Don’t just match.
              <br />
              <span>Make something.</span>
            </h2>
            <p>
              An accepted exchange becomes a shared Skill Mission: two sessions
              each, practical exercises, and something to show for it.
            </p>
            <Link className="j-button j-button-light" href="/discover">
              Let’s make a skill swap <ArrowUpRight size={17} />
            </Link>
          </div>
          <div
            className="j-mission-note"
            aria-label="What a Skill Mission includes"
          >
            <span className="j-note-fold" />
            <ArrowDownUp size={27} />
            <h3>
              A little give.
              <br />A lot of growth.
            </h3>
            <ul>
              <li>
                <Check size={15} /> Two skills, one exchange
              </li>
              <li>
                <Check size={15} /> Four hands-on sessions
              </li>
              <li>
                <Check size={15} /> A shared deliverable
              </li>
            </ul>
            <span className="j-note-signoff">
              Your next chapter starts together.
            </span>
          </div>
        </section>
      </main>
      <footer className="j-footer">
        <Link className="j-brand" href="/discover">
          <span>
            <ArrowDownUp size={20} />
          </span>
          SkillSwap<span className="j-brand-dot">.</span>
        </Link>
        <p>Your skills are your currency.</p>
        <Link href="/discover">
          Enter the marketplace <ArrowUpRight size={16} />
        </Link>
      </footer>
    </div>
  );
}
