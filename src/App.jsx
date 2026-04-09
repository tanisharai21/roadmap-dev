import { useState, useEffect, useCallback } from "react";

const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;500;600;700;800&family=JetBrains+Mono:wght@300;400;500&display=swap');

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  :root {
    --bg: #0a0a0f;
    --surface: #111118;
    --surface2: #1a1a24;
    --border: #2a2a3a;
    --border2: #3a3a50;
    --text: #e8e8f0;
    --muted: #6b6b85;
    --accent: #7c3aed;
    --accent2: #a855f7;
    --accent3: #c084fc;
    --green: #10b981;
    --yellow: #f59e0b;
    --red: #ef4444;
    --blue: #3b82f6;
    --orange: #f97316;
    --pink: #ec4899;
    --cyan: #06b6d4;
    --font: 'Syne', sans-serif;
    --mono: 'JetBrains Mono', monospace;
    --radius: 12px;
    --shadow: 0 4px 24px rgba(0,0,0,0.5);
    --glow: 0 0 40px rgba(124, 58, 237, 0.15);
  }

  html { scroll-behavior: smooth; }

  body {
    background: var(--bg);
    color: var(--text);
    font-family: var(--font);
    line-height: 1.6;
    min-height: 100vh;
  }

  .app { min-height: 100vh; display: flex; flex-direction: column; }

  /* NAV */
  .nav {
    position: sticky; top: 0; z-index: 100;
    background: rgba(10,10,15,0.92);
    backdrop-filter: blur(20px);
    border-bottom: 1px solid var(--border);
    padding: 0 2rem;
    display: flex; align-items: center; justify-content: space-between;
    height: 60px;
  }
  .nav-logo {
    display: flex; align-items: center; gap: 10px;
    font-weight: 800; font-size: 1.1rem; letter-spacing: -0.5px;
    cursor: pointer;
    background: linear-gradient(135deg, var(--accent2), var(--cyan));
    -webkit-background-clip: text; -webkit-text-fill-color: transparent;
  }
  .nav-logo-icon {
    width: 28px; height: 28px;
    background: linear-gradient(135deg, var(--accent), var(--cyan));
    border-radius: 6px;
    display: flex; align-items: center; justify-content: center;
    color: white; font-size: 14px; font-weight: 800;
    flex-shrink: 0;
  }
  .nav-links { display: flex; align-items: center; gap: 8px; }
  .nav-link {
    padding: 6px 14px; border-radius: 8px;
    font-size: 0.85rem; font-weight: 500; cursor: pointer;
    color: var(--muted); transition: all 0.2s;
    background: transparent; border: none; font-family: var(--font);
  }
  .nav-link:hover { color: var(--text); background: var(--surface2); }
  .nav-link.active { color: var(--accent3); }
  .nav-cta {
    padding: 7px 16px; border-radius: 8px;
    background: linear-gradient(135deg, var(--accent), var(--accent2));
    color: white; font-size: 0.85rem; font-weight: 600;
    border: none; cursor: pointer; font-family: var(--font);
    transition: opacity 0.2s;
  }
  .nav-cta:hover { opacity: 0.85; }

  /* HERO */
  .hero {
    padding: 80px 2rem 60px;
    text-align: center;
    position: relative;
    overflow: hidden;
  }
  .hero::before {
    content: '';
    position: absolute; top: -100px; left: 50%; transform: translateX(-50%);
    width: 600px; height: 600px;
    background: radial-gradient(circle, rgba(124,58,237,0.12) 0%, transparent 70%);
    pointer-events: none;
  }
  .hero-badge {
    display: inline-flex; align-items: center; gap: 6px;
    padding: 5px 14px; border-radius: 100px;
    background: rgba(124,58,237,0.1);
    border: 1px solid rgba(124,58,237,0.3);
    color: var(--accent3); font-size: 0.78rem; font-weight: 600;
    letter-spacing: 1px; text-transform: uppercase; margin-bottom: 24px;
    font-family: var(--mono);
  }
  .hero-badge-dot {
    width: 6px; height: 6px; border-radius: 50%;
    background: var(--green);
    box-shadow: 0 0 8px var(--green);
    animation: pulse 2s infinite;
  }
  @keyframes pulse { 0%,100%{opacity:1} 50%{opacity:0.4} }
  .hero h1 {
    font-size: clamp(2.4rem, 5vw, 4.2rem);
    font-weight: 800; line-height: 1.1;
    letter-spacing: -2px; margin-bottom: 20px;
    background: linear-gradient(135deg, var(--text) 0%, var(--accent3) 60%, var(--cyan) 100%);
    -webkit-background-clip: text; -webkit-text-fill-color: transparent;
  }
  .hero-sub {
    max-width: 540px; margin: 0 auto 36px;
    color: var(--muted); font-size: 1.05rem; line-height: 1.7;
  }
  .hero-actions { display: flex; gap: 12px; justify-content: center; flex-wrap: wrap; }
  .btn-primary {
    padding: 12px 28px; border-radius: 10px;
    background: linear-gradient(135deg, var(--accent), var(--accent2));
    color: white; font-size: 0.95rem; font-weight: 700;
    border: none; cursor: pointer; font-family: var(--font);
    transition: transform 0.2s, box-shadow 0.2s;
    box-shadow: 0 4px 20px rgba(124,58,237,0.4);
  }
  .btn-primary:hover { transform: translateY(-2px); box-shadow: 0 8px 30px rgba(124,58,237,0.5); }
  .btn-outline {
    padding: 12px 28px; border-radius: 10px;
    background: transparent; color: var(--text);
    font-size: 0.95rem; font-weight: 600;
    border: 1px solid var(--border2); cursor: pointer; font-family: var(--font);
    transition: all 0.2s;
  }
  .btn-outline:hover { border-color: var(--accent); color: var(--accent3); background: rgba(124,58,237,0.05); }
  .hero-stats {
    display: flex; gap: 40px; justify-content: center; margin-top: 56px;
    flex-wrap: wrap;
  }
  .stat { text-align: center; }
  .stat-num {
    font-size: 1.8rem; font-weight: 800; letter-spacing: -1px;
    background: linear-gradient(135deg, var(--accent2), var(--cyan));
    -webkit-background-clip: text; -webkit-text-fill-color: transparent;
  }
  .stat-label { font-size: 0.78rem; color: var(--muted); font-family: var(--mono); letter-spacing: 1px; margin-top: 2px; }

  /* SEARCH */
  .search-bar {
    max-width: 600px; margin: 0 auto 48px;
    padding: 0 2rem;
  }
  .search-wrap {
    position: relative;
    background: var(--surface);
    border: 1px solid var(--border2);
    border-radius: 12px;
    display: flex; align-items: center;
    transition: border-color 0.2s;
  }
  .search-wrap:focus-within { border-color: var(--accent); box-shadow: 0 0 0 3px rgba(124,58,237,0.12); }
  .search-icon { padding: 0 14px; color: var(--muted); font-size: 1rem; }
  .search-input {
    flex: 1; padding: 14px 0;
    background: transparent; border: none; outline: none;
    color: var(--text); font-size: 0.95rem; font-family: var(--font);
  }
  .search-input::placeholder { color: var(--muted); }
  .search-kbd {
    padding: 3px 8px; margin-right: 12px;
    border-radius: 6px; background: var(--surface2);
    border: 1px solid var(--border); color: var(--muted);
    font-size: 0.72rem; font-family: var(--mono);
  }

  /* TABS */
  .tabs-wrap { padding: 0 2rem; margin-bottom: 32px; }
  .tabs {
    max-width: 1100px; margin: 0 auto;
    display: flex; gap: 4px;
    background: var(--surface); border: 1px solid var(--border);
    border-radius: 10px; padding: 4px;
    overflow-x: auto;
  }
  .tab {
    padding: 8px 18px; border-radius: 7px;
    font-size: 0.85rem; font-weight: 600; cursor: pointer;
    color: var(--muted); white-space: nowrap;
    background: transparent; border: none; font-family: var(--font);
    transition: all 0.2s;
  }
  .tab.active { background: var(--surface2); color: var(--text); }
  .tab:hover:not(.active) { color: var(--text); }

  /* CARDS GRID */
  .cards-section { padding: 0 2rem 60px; }
  .section-header {
    max-width: 1100px; margin: 0 auto 24px;
    display: flex; align-items: center; justify-content: space-between;
  }
  .section-title {
    font-size: 1.1rem; font-weight: 700; letter-spacing: -0.5px;
    display: flex; align-items: center; gap: 10px;
  }
  .section-title-dot {
    width: 8px; height: 8px; border-radius: 50%;
    background: linear-gradient(135deg, var(--accent), var(--cyan));
  }
  .section-count {
    font-size: 0.78rem; font-family: var(--mono);
    color: var(--muted); padding: 2px 10px;
    background: var(--surface); border: 1px solid var(--border);
    border-radius: 100px;
  }
  .cards-grid {
    max-width: 1100px; margin: 0 auto;
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
    gap: 16px;
  }
  .card {
    background: var(--surface);
    border: 1px solid var(--border);
    border-radius: var(--radius);
    padding: 20px;
    cursor: pointer;
    transition: all 0.25s;
    position: relative;
    overflow: hidden;
    display: flex; flex-direction: column; gap: 12px;
  }
  .card::before {
    content: '';
    position: absolute; top: 0; left: 0; right: 0; height: 2px;
    opacity: 0; transition: opacity 0.25s;
  }
  .card:hover {
    border-color: var(--border2);
    transform: translateY(-3px);
    box-shadow: var(--shadow);
  }
  .card:hover::before { opacity: 1; }
  .card-top { display: flex; align-items: flex-start; justify-content: space-between; gap: 12px; }
  .card-icon {
    width: 40px; height: 40px; border-radius: 10px;
    display: flex; align-items: center; justify-content: center;
    font-size: 1.2rem; flex-shrink: 0;
  }
  .card-badges { display: flex; gap: 6px; flex-wrap: wrap; align-items: center; }
  .badge {
    padding: 2px 9px; border-radius: 100px;
    font-size: 0.7rem; font-weight: 600; font-family: var(--mono);
    text-transform: uppercase; letter-spacing: 0.5px;
  }
  .badge-role { background: rgba(124,58,237,0.15); color: var(--accent3); border: 1px solid rgba(124,58,237,0.3); }
  .badge-skill { background: rgba(6,182,212,0.12); color: var(--cyan); border: 1px solid rgba(6,182,212,0.25); }
  .badge-new { background: rgba(16,185,129,0.12); color: var(--green); border: 1px solid rgba(16,185,129,0.25); }
  .badge-popular { background: rgba(249,115,22,0.12); color: var(--orange); border: 1px solid rgba(249,115,22,0.25); }
  .card-title { font-size: 1rem; font-weight: 700; letter-spacing: -0.3px; }
  .card-desc { font-size: 0.82rem; color: var(--muted); line-height: 1.6; }
  .card-footer {
    display: flex; align-items: center; justify-content: space-between;
    padding-top: 10px; border-top: 1px solid var(--border);
    margin-top: auto;
  }
  .card-progress-wrap { display: flex; align-items: center; gap: 8px; flex: 1; }
  .progress-bar {
    flex: 1; height: 4px; border-radius: 100px;
    background: var(--border);
  }
  .progress-fill {
    height: 100%; border-radius: 100px;
    background: linear-gradient(90deg, var(--accent), var(--accent2));
    transition: width 0.4s;
  }
  .progress-text { font-size: 0.72rem; font-family: var(--mono); color: var(--muted); }
  .card-arrow { color: var(--muted); font-size: 0.9rem; transition: transform 0.2s; }
  .card:hover .card-arrow { transform: translateX(3px); color: var(--accent3); }

  /* ROADMAP DETAIL */
  .detail-overlay {
    position: fixed; inset: 0; z-index: 200;
    background: rgba(0,0,0,0.85);
    backdrop-filter: blur(8px);
    display: flex; align-items: flex-start; justify-content: center;
    overflow-y: auto; padding: 2rem;
    animation: fadeIn 0.2s;
  }
  @keyframes fadeIn { from{opacity:0} to{opacity:1} }
  .detail-modal {
    background: var(--surface);
    border: 1px solid var(--border2);
    border-radius: 20px;
    width: 100%; max-width: 900px;
    overflow: hidden;
    animation: slideUp 0.25s;
    margin: auto;
  }
  @keyframes slideUp { from{transform:translateY(30px);opacity:0} to{transform:translateY(0);opacity:1} }
  .detail-header {
    padding: 32px;
    background: linear-gradient(135deg, var(--bg), var(--surface2));
    border-bottom: 1px solid var(--border);
    position: relative;
  }
  .detail-close {
    position: absolute; top: 20px; right: 20px;
    width: 36px; height: 36px; border-radius: 50%;
    background: var(--surface); border: 1px solid var(--border);
    color: var(--muted); cursor: pointer; font-size: 1rem;
    display: flex; align-items: center; justify-content: center;
    transition: all 0.2s; font-family: var(--font);
  }
  .detail-close:hover { color: var(--text); border-color: var(--border2); }
  .detail-title-row { display: flex; align-items: center; gap: 14px; margin-bottom: 12px; }
  .detail-icon {
    width: 52px; height: 52px; border-radius: 14px;
    display: flex; align-items: center; justify-content: center;
    font-size: 1.6rem;
  }
  .detail-title { font-size: 1.8rem; font-weight: 800; letter-spacing: -1px; }
  .detail-meta {
    display: flex; align-items: center; gap: 16px; flex-wrap: wrap;
    margin-top: 16px;
  }
  .detail-stat {
    display: flex; align-items: center; gap: 6px;
    font-size: 0.82rem; color: var(--muted); font-family: var(--mono);
  }
  .detail-stat-dot { width: 6px; height: 6px; border-radius: 50%; }
  .detail-progress-section { padding: 0 32px; margin: 24px 0 8px; }
  .detail-progress-header {
    display: flex; justify-content: space-between; align-items: center; margin-bottom: 8px;
  }
  .detail-progress-label { font-size: 0.85rem; font-weight: 600; }
  .detail-progress-pct { font-size: 0.85rem; font-family: var(--mono); color: var(--accent3); }
  .detail-progress-bar {
    height: 8px; border-radius: 100px; background: var(--border); overflow: hidden;
  }
  .detail-progress-fill {
    height: 100%; border-radius: 100px;
    background: linear-gradient(90deg, var(--accent), var(--cyan));
    transition: width 0.6s cubic-bezier(0.4,0,0.2,1);
  }
  .detail-body { padding: 24px 32px 32px; }
  .topics-label {
    font-size: 0.78rem; font-weight: 700; letter-spacing: 2px;
    text-transform: uppercase; color: var(--muted); font-family: var(--mono);
    margin-bottom: 16px;
  }
  .phase {
    margin-bottom: 24px;
    border: 1px solid var(--border);
    border-radius: 12px;
    overflow: hidden;
  }
  .phase-header {
    padding: 14px 20px;
    background: var(--surface2);
    border-bottom: 1px solid var(--border);
    display: flex; align-items: center; gap: 10px;
    cursor: pointer;
  }
  .phase-num {
    width: 26px; height: 26px; border-radius: 50%;
    display: flex; align-items: center; justify-content: center;
    font-size: 0.72rem; font-weight: 800; font-family: var(--mono);
    background: linear-gradient(135deg, var(--accent), var(--accent2));
    color: white; flex-shrink: 0;
  }
  .phase-name { font-weight: 700; font-size: 0.95rem; flex: 1; }
  .phase-progress { font-size: 0.75rem; font-family: var(--mono); color: var(--muted); }
  .phase-chevron { color: var(--muted); font-size: 0.8rem; transition: transform 0.2s; }
  .phase-chevron.open { transform: rotate(90deg); }
  .phase-topics { padding: 16px 20px; display: flex; flex-direction: column; gap: 8px; }
  .topic {
    display: flex; align-items: center; gap: 12px;
    padding: 10px 14px; border-radius: 8px;
    background: var(--bg); border: 1px solid var(--border);
    cursor: pointer; transition: all 0.2s; user-select: none;
  }
  .topic:hover { border-color: var(--border2); background: var(--surface2); }
  .topic-check {
    width: 20px; height: 20px; border-radius: 50%;
    border: 2px solid var(--border2);
    flex-shrink: 0; display: flex; align-items: center; justify-content: center;
    transition: all 0.2s; font-size: 0.65rem;
  }
  .topic.done .topic-check {
    background: var(--green); border-color: var(--green); color: white;
  }
  .topic.skip .topic-check {
    background: var(--muted); border-color: var(--muted); color: white; opacity: 0.6;
  }
  .topic.in-progress .topic-check {
    background: var(--yellow); border-color: var(--yellow); color: white;
  }
  .topic-name {
    font-size: 0.88rem; font-weight: 500; flex: 1;
    transition: color 0.2s;
  }
  .topic.done .topic-name { text-decoration: line-through; color: var(--muted); }
  .topic-tag {
    font-size: 0.7rem; font-family: var(--mono);
    padding: 2px 8px; border-radius: 100px;
    background: var(--surface2); color: var(--muted);
    border: 1px solid var(--border);
  }
  .topic-actions {
    display: flex; gap: 4px;
  }
  .topic-action {
    width: 24px; height: 24px; border-radius: 6px;
    display: flex; align-items: center; justify-content: center;
    font-size: 0.7rem; cursor: pointer; transition: all 0.15s;
    background: transparent; border: 1px solid transparent;
    color: var(--muted);
  }
  .topic-action:hover { background: var(--surface); border-color: var(--border); color: var(--text); }
  .topic-action.active-done { background: rgba(16,185,129,0.1); color: var(--green); border-color: rgba(16,185,129,0.3); }
  .topic-action.active-prog { background: rgba(245,158,11,0.1); color: var(--yellow); border-color: rgba(245,158,11,0.3); }
  .topic-action.active-skip { background: rgba(107,107,133,0.15); color: var(--muted); border-color: var(--border); }

  /* FOOTER */
  .footer {
    margin-top: auto;
    border-top: 1px solid var(--border);
    padding: 40px 2rem;
    background: var(--surface);
  }
  .footer-inner {
    max-width: 1100px; margin: 0 auto;
    display: flex; align-items: center; justify-content: space-between;
    flex-wrap: wrap; gap: 16px;
  }
  .footer-logo {
    font-weight: 800; font-size: 1rem;
    background: linear-gradient(135deg, var(--accent2), var(--cyan));
    -webkit-background-clip: text; -webkit-text-fill-color: transparent;
  }
  .footer-links { display: flex; gap: 20px; flex-wrap: wrap; }
  .footer-link { font-size: 0.83rem; color: var(--muted); cursor: pointer; transition: color 0.2s; }
  .footer-link:hover { color: var(--text); }
  .footer-copy { font-size: 0.78rem; color: var(--muted); font-family: var(--mono); }

  /* SCROLLBAR */
  ::-webkit-scrollbar { width: 6px; height: 6px; }
  ::-webkit-scrollbar-track { background: var(--bg); }
  ::-webkit-scrollbar-thumb { background: var(--border2); border-radius: 3px; }
  ::-webkit-scrollbar-thumb:hover { background: var(--muted); }

  @media (max-width: 640px) {
    .hero { padding: 50px 1.5rem 40px; }
    .hero h1 { font-size: 2rem; }
    .nav { padding: 0 1rem; }
    .nav-links { display: none; }
    .cards-section, .tabs-wrap, .search-bar { padding-left: 1rem; padding-right: 1rem; }
    .detail-overlay { padding: 1rem; }
    .detail-header, .detail-body, .detail-progress-section { padding: 20px; }
    .hero-stats { gap: 24px; }
  }
`;

const ROADMAPS = [
  {
    id: "frontend",
    title: "Frontend Development",
    icon: "🎨",
    iconBg: "rgba(236,72,153,0.15)",
    type: "role",
    popular: true,
    color: "#ec4899",
    desc: "Learn everything needed to become a proficient frontend developer with modern tools.",
    topics: 45,
    phases: [
      { name: "Internet Fundamentals", 
      topics: [
        {
      name: "How the internet works",
      link: "https://developer.mozilla.org/en-US/docs/Learn/Common_questions/How_does_the_Internet_work"
        },
        {
      name: "HTTP & HTTPS",
      link: "https://developer.mozilla.org/en-US/docs/Web/HTTP/Overview"
        },
        {
      name: "DNS & Domain names",
      link: "https://developer.mozilla.org/en-US/docs/Learn/Common_questions/What_is_a_domain_name"
        },
        {
      name: "Browsers & how they work",
      link: "https://web.dev/howbrowserswork/"
        },
        {
      name: "Hosting basics",
      link: "https://developer.mozilla.org/en-US/docs/Learn/Common_questions/What_is_a_web_server"
        }
        ] },
      { name: "HTML", 
      topics: [
         { name: "HTML basics & syntax", link: "https://developer.mozilla.org/en-US/docs/Learn/HTML/Introduction_to_HTML" },
         { name: "Semantic HTML", link: "https://developer.mozilla.org/en-US/docs/Glossary/Semantics" },
         { name: "Forms & validations", link: "https://developer.mozilla.org/en-US/docs/Learn/Forms" },
         { name: "SEO basics", link: "https://developers.google.com/search/docs/fundamentals/seo-starter-guide" },
         { name: "Accessibility (a11y)", link: "https://developer.mozilla.org/en-US/docs/Learn/Accessibility" }
        ]
      },
      { name: "CSS", 
      topics: [
        {name: "CSS selectors & specificity", link: "https://www.w3schools.com/css/css_specificity.asp" },
        {name: "Box model", link: "https://www.w3schools.com/css/css_boxmodel.asp"},
        {name: "Flexbox", link: "https://www.w3schools.com/css/css3_flexbox.asp"},
        {name: "CSS Grid", link:"https://www.w3schools.com/css/css_grid.asp" },
        {name: "Responsive design", link: "https://www.w3schools.com/html/html_responsive.asp"},
        {name: "Animations", link:"https://www.w3schools.com/css/css3_animations.asp" },
        {name: "CSS Variables", link: "https://www.w3schools.com/css/css3_variables.asp"}
        ] },
      { name: "JavaScript", 
      topics: [
        {name: "JS fundamentals", link: "https://developer.mozilla.org/en-US/curriculum/core/javascript-fundamentals/"},
        {name: "DOM manipulation", link: "https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Scripting/DOM_scripting"},
        {name: "Fetch API / Ajax", link: "https://www.geeksforgeeks.org/javascript/difference-between-ajax-and-fetch-api/"},
        {name: "ES6+ features", link: "https://dev.to/mukeshb/javascript-es6-features-a-complete-overview-15a7"},
        {name: "Async / Promises", link: "https://developer.mozilla.org/en-US/docs/Learn_web_development/Extensions/Async_JS/Promises"},
        {name: "Modules", link: "https://www.w3schools.com/js/js_modules.asp"},
        {name: "TypeScript basics", link: "http://typescriptlang.org/docs/handbook/2/basic-types.html"}
       ] },
      { name: "Modern Frameworks", 
      topics: [
       { name: "Vue.js",
      link: "https://vuejs.org/guide/introduction.html"
    },
    {
      name: "Angular",
      link: "https://angular.dev/tutorials/first-app"
    },
    {
      name: "Next.js",
      link: "https://nextjs.org/learn"
    },
    {
      name: "State management",
      link: "https://redux.js.org/introduction/getting-started"
    },
    {
      name: "Testing (Jest, Vitest)",
      link: "https://jestjs.io/docs/getting-started"
    }
      ] },
      { name: "Tools & DevOps", 
      topics: [
        {
      name: "Version control (Git)",
      link: "https://git-scm.com/docs/gittutorial"
    },
    {
      name: "npm / yarn / pnpm",
      link: "https://docs.npmjs.com/about-npm"
    },
    {
      name: "Webpack / Vite",
      link: "https://vitejs.dev/guide/"
    },
    {
      name: "CI/CD pipelines",
      link: "https://docs.github.com/en/actions/learn-github-actions/understanding-github-actions"
    },
    {
      name: "Performance optimization",
      link: "https://web.dev/fast/"
    }
      ]
       },
    ]
  },
  {
    id: "backend",
    title: "Backend Development",
    icon: "⚙️",
    iconBg: "rgba(59,130,246,0.15)",
    type: "role",
    popular: true,
    color: "#3b82f6",
    desc: "Master server-side programming, databases, APIs and cloud infrastructure.",
    topics: 50,
    phases: [
      { name: "Internet & OS", 
      topics: [
        {
      name: "How the internet works",
      link: "https://developer.mozilla.org/en-US/docs/Learn/Common_questions/How_does_the_Internet_work"
    },
    {
      name: "Terminal usage",
      link: "https://ubuntu.com/tutorials/command-line-for-beginners"
    },
    {
      name: "OS concepts",
      link: "https://www.geeksforgeeks.org/operating-systems/"
    },
    {
      name: "Networking basics",
      link: "https://www.geeksforgeeks.org/basics-computer-networking/"
    },
    {
      name: "SSH",
      link: "https://www.ssh.com/academy/ssh"
    }
       ] },
      { name: "Languages", 
      topics: [
        {
      name: "Node.js",
      link: "https://nodejs.org/en/learn/getting-started/introduction-to-nodejs"
    },
    {
      name: "Python",
      link: "https://docs.python.org/3/tutorial/index.html"
    },
    {
      name: "Go",
      link: "https://go.dev/doc/tutorial/getting-started"
    },
    {
      name: "Java",
      link: "https://docs.oracle.com/javase/tutorial/"
    },
    {
      name: "Rust basics",
      link: "https://doc.rust-lang.org/book/"
    },
    {
      name: "PHP",
      link: "https://www.php.net/manual/en/getting-started.php"
    }
       ] },
      { name: "Databases", 
      topics: [
        {
      name: "SQL basics",
      link: "https://www.w3schools.com/sql/"
    },
    {
      name: "PostgreSQL",
      link: "https://www.postgresql.org/docs/current/tutorial.html"
    },
    {
      name: "MongoDB",
      link: "https://www.mongodb.com/docs/manual/tutorial/getting-started/"
    },
    {
      name: "Database design",
      link: "https://www.geeksforgeeks.org/database-normalization/"
    },
    {
      name: "Indexing & optimization",
      link: "https://use-the-index-luke.com/"
    },
    {
      name: "ORM (Prisma)",
      link: "https://www.prisma.io/docs/getting-started"
    }
      ] },
      { name: "APIs", 
      topics: [
        {
      name: "REST API fundamentals",
      link: "https://developer.mozilla.org/en-US/docs/Glossary/REST"
    },
    {
      name: "Express.js",
      link: "https://expressjs.com/en/starter/installing.html"
    },
    {
      name: "API design best practices",
      link: "https://learn.microsoft.com/en-us/azure/architecture/best-practices/api-design"
    },
    {
      name: "Authentication (JWT)",
      link: "https://jwt.io/introduction"
    },
    {
      name: "API testing (Postman)",
      link: "https://learning.postman.com/docs/getting-started/introduction/"
    },
    {
      name: "GraphQL basics",
      link: "https://graphql.org/learn/"
    }
       ] },
      { name: "Infrastructure", 
      topics: [
        {
      name: "Hosting & deployment basics",
      link: "https://developer.mozilla.org/en-US/docs/Learn/Server-side/First_steps/Introduction"
    },
    {
      name: "Docker",
      link: "https://docs.docker.com/get-started/"
    },
    {
      name: "AWS basics",
      link: "https://aws.amazon.com/getting-started/"
    },
    {
      name: "Nginx",
      link: "https://nginx.org/en/docs/beginners_guide.html"
    },
    {
      name: "CI/CD pipelines",
      link: "https://docs.github.com/en/actions"
    },
    {
      name: "Monitoring & logging",
      link: "https://prometheus.io/docs/introduction/overview/"
    }] },
      { name: "Security", 
      topics: [
        {
      name: "OWASP Top 10",
      link: "https://owasp.org/www-project-top-ten/"
    },
    {
      name: "Authentication & authorization",
      link: "https://auth0.com/docs/get-started/identity-fundamentals"
    },
    {
      name: "HTTPS / SSL / TLS",
      link: "https://www.cloudflare.com/learning/ssl/what-is-ssl/"
    },
    {
      name: "Common attacks",
      link: "https://portswigger.net/web-security"
    },
    {
      name: "Secure coding practices",
      link: "https://cheatsheetseries.owasp.org/"
    }
      ] },
    ]
  },
  {
    id: "devops",
    title: "DevOps",
    icon: "🚀",
    iconBg: "rgba(16,185,129,0.15)",
    type: "role",
    popular: false,
    color: "#10b981",
    desc: "Learn CI/CD, containerization, infrastructure as code and cloud operations.",
    topics: 42,
    phases: [
      { name: "Linux & Networking", topics: 
      [{name:"Linux fundamentals",
        link: "https://www.geeksforgeeks.org/linux-unix/introduction-to-linux-operating-system/"
      },
      {
      name: "Shell scripting",
      link: "https://www.geeksforgeeks.org/linux-unix/introduction-linux-shell-shell-scripting/"
    },
    {
      name: "Networking basics",
      link: "https://www.geeksforgeeks.org/computer-networks/basics-computer-networking/"
    },
    {
      name: "TCP/IP",
      link:"https://www.geeksforgeeks.org/computer-networks/tcp-ip-model/"
    },
    {
      name: "Firewalls & proxy",
      link: "https://www.geeksforgeeks.org/computer-networks/difference-between-firewall-and-proxy-server/"
    }
     ] },
      { name: "Containers", 
        topics: [
          {
            name: "Docker",
            link:  "https://www.docker.com/"
          },
          {
            name: "Docker Compose",
            link: "https://docs.docker.com/compose/"
          },
          {
            name: "Kubernetes",
            link: "https://kubernetes.io/"

          },
          {
            name: "Helm",
            link: "https://helm.sh/"
          },
          {
            name: "Container registries",
            link: "https://docs.docker.com/get-started/docker-concepts/the-basics/what-is-a-registry/"
          }
        ] },
      { name: "CI/CD", topics: 
        [
          {
            name: "GitHub Actions",
            link: "https://github.com/features/actions"
          },
          {
            name: "Jenkins",
            Link: "https://www.jenkins.io/"
          },
          {
            name: "GitLab CI",
            link: "https://docs.gitlab.com/ci/"
          },
          {
            name: "ArgoCD",
            link: "https://argo-cd.readthedocs.io/en/stable/"
          },
          {
            name: "Deployment strategies",
            link: "https://www.geeksforgeeks.org/devops/deployment-strategies-in-aws/"
          }
         ] },
      { name: "Infrastructure as Code", 
        topics: 
        [
          {
      name: "Terraform",
      link: "https://www.terraform.io/"
    },
    {
      name: "Ansible",
      link: "https://www.ansible.com/"
    },
    {
      name: "Pulumi",
      link: "https://www.pulumi.com/"
    },
    {
      name: "CloudFormation",
      link: "https://docs.aws.amazon.com/cloudformation/"
    },
    {
      name: "Environment management",
      link: "https://www.redhat.com/en/topics/automation/what-is-environment-management"
    }
          ] },
      { name: "Cloud Platforms", topics: [
        {
      name: "AWS fundamentals",
      link: "https://aws.amazon.com/getting-started/"
    },
    {
      name: "GCP",
      link: "https://cloud.google.com/docs"
    },
    {
      name: "Azure",
      link: "https://learn.microsoft.com/en-us/azure/"
    },
    {
      name: "Cost optimization",
      link: "https://aws.amazon.com/aws-cost-management/"
    },
    {
      name: "Auto-scaling",
      link: "https://docs.aws.amazon.com/autoscaling/"
    }
        ] },
      { name: "Monitoring", topics: [
        {
      name: "Prometheus",
      link: "https://prometheus.io/docs/introduction/overview/"
    },
    {
      name: "Grafana",
      link: "https://grafana.com/docs/"
    },
    {
      name: "ELK Stack",
      link: "https://www.elastic.co/what-is/elk-stack"
    },
    {
      name: "Alerting",
      link: "https://prometheus.io/docs/alerting/latest/overview/"
    },
    {
      name: "SRE principles",
      link: "https://sre.google/sre-book/table-of-contents/"
    }
        ] },
    ]
  },
  {
    id: "react",
    title: "React",
    icon: "⚛️",
    iconBg: "rgba(6,182,212,0.15)",
    type: "skill",
    popular: true,
    color: "#06b6d4",
    desc: "Deep dive into React from fundamentals to advanced patterns and performance.",
    topics: 38,
    phases: [
      { name: "Core Concepts", topics: [
       {
      name: "JSX",
      link: "https://react.dev/learn/writing-markup-with-jsx"
    },
    {
      name: "Components",
      link: "https://react.dev/learn/your-first-component"
    },
    {
      name: "Props & State",
      link: "https://react.dev/learn/passing-props-to-a-component"
    },
    {
      name: "Event handling",
      link: "https://react.dev/learn/responding-to-events"
    },
    {
      name: "Conditional rendering",
      link: "https://react.dev/learn/conditional-rendering"
    },
    {
      name: "Lists & keys",
      link: "https://react.dev/learn/rendering-lists"
    }
  ]  },
      { name: "Hooks", topics: [
        {
      name: "useState",
      link: "https://react.dev/reference/react/useState"
    },
    {
      name: "useEffect",
      link: "https://react.dev/reference/react/useEffect"
    },
    {
      name: "useContext",
      link: "https://react.dev/reference/react/useContext"
    },
    {
      name: "useReducer",
      link: "https://react.dev/reference/react/useReducer"
    },
    {
      name: "useRef",
      link: "https://react.dev/reference/react/useRef"
    },
    {
      name: "useMemo & useCallback",
      link: "https://react.dev/reference/react/useMemo"
    },
    {
      name: "Custom hooks",
      link: "https://react.dev/learn/reusing-logic-with-custom-hooks"
    }] },
      { name: "Patterns", topics: [
        {
      name: "Component composition",
      link: "https://react.dev/learn/passing-props-to-a-component#passing-jsx-as-children"
    },
    {
      name: "Render props",
      link: "https://legacy.reactjs.org/docs/render-props.html"
    },
    {
      name: "Higher-order components",
      link: "https://legacy.reactjs.org/docs/higher-order-components.html"
    },
    {
      name: "Compound components",
      link: "https://kentcdodds.com/blog/compound-components-with-react-hooks"
    },
    {
      name: "Context patterns",
      link: "https://react.dev/reference/react/useContext"
    }] },
      { name: "Ecosystem", topics: [
        {
      name: "React Router",
      link: "https://reactrouter.com/en/main"
    },
    {
      name: "Redux / Zustand",
      link: "https://redux.js.org/"
    },
    {
      name: "TanStack Query",
      link: "https://tanstack.com/query/latest"
    },
    {
      name: "React Hook Form",
      link: "https://react-hook-form.com/"
    },
    {
      name: "Testing Library",
      link: "https://testing-library.com/docs/react-testing-library/intro/"
    }] },
      { name: "Performance", topics: [
        {
      name: "Code splitting",
      link: "https://react.dev/reference/react/lazy"
    },
    {
      name: "Lazy loading",
      link: "https://react.dev/reference/react/lazy"
    },
    {
      name: "Virtual DOM",
      link: "https://react.dev/learn/render-and-commit"
    },
    {
      name: "Reconciliation",
      link: "https://react.dev/learn/render-and-commit#step-2-react-commits-changes-to-the-dom"
    },
    {
      name: "React.memo",
      link: "https://react.dev/reference/react/memo"
    },
    {
      name: "Profiling",
      link: "https://react.dev/reference/react/Profiler"
    }] },
    ]
  },
  {
    id: "python",
    title: "Python",
    icon: "🐍",
    iconBg: "rgba(245,158,11,0.15)",
    type: "skill",
    popular: false,
    isNew: false,
    color: "#f59e0b",
    desc: "From Python basics to advanced programming with OOP, async, and popular frameworks.",
    topics: 40,
    phases: [
      { name: "Fundamentals", topics: [
        {
      name: "Variables & types",
      link: "https://docs.python.org/3/tutorial/introduction.html#using-python-as-a-calculator"
    },
    {
      name: "Control flow",
      link: "https://docs.python.org/3/tutorial/controlflow.html"
    },
    {
      name: "Functions",
      link: "https://docs.python.org/3/tutorial/controlflow.html#defining-functions"
    },
    {
      name: "Error handling",
      link: "https://docs.python.org/3/tutorial/errors.html"
    },
    {
      name: "File I/O",
      link: "https://docs.python.org/3/tutorial/inputoutput.html#reading-and-writing-files"
    },
    {
      name: "Comprehensions",
      link: "https://docs.python.org/3/tutorial/datastructures.html#list-comprehensions"
    }] },
      { name: "OOP & Modules", topics: [
        {
      name: "Classes & objects",
      link: "https://docs.python.org/3/tutorial/classes.html"
    },
    {
      name: "Inheritance",
      link: "https://docs.python.org/3/tutorial/classes.html#inheritance"
    },
    {
      name: "Dunder methods",
      link: "https://docs.python.org/3/reference/datamodel.html#special-method-names"
    },
    {
      name: "Decorators",
      link: "https://docs.python.org/3/glossary.html#term-decorator"
    },
    {
      name: "Context managers",
      link: "https://docs.python.org/3/reference/datamodel.html#context-managers"
    },
    {
      name: "Packages",
      link: "https://docs.python.org/3/tutorial/modules.html#packages"
    }] },
      { name: "Standard Library", topics: [
        {
      name: "itertools",
      link: "https://docs.python.org/3/library/itertools.html"
    },
    {
      name: "collections",
      link: "https://docs.python.org/3/library/collections.html"
    },
    {
      name: "pathlib",
      link: "https://docs.python.org/3/library/pathlib.html"
    },
    {
      name: "datetime",
      link: "https://docs.python.org/3/library/datetime.html"
    },
    {
      name: "json / csv",
      link: "https://docs.python.org/3/library/json.html"
    },
    {
      name: "threading",
      link: "https://docs.python.org/3/library/threading.html"
    },
    {
      name: "asyncio",
      link: "https://docs.python.org/3/library/asyncio.html"
    }] },
      { name: "Frameworks", topics: [
        {
      name: "FastAPI",
      link: "https://fastapi.tiangolo.com/"
    },
    {
      name: "Django",
      link: "https://docs.djangoproject.com/en/stable/"
    },
    {
      name: "Flask",
      link: "https://flask.palletsprojects.com/"
    },
    {
      name: "SQLAlchemy",
      link: "https://docs.sqlalchemy.org/"
    },
    {
      name: "Pydantic",
      link: "https://docs.pydantic.dev/"
    }] },
      { name: "Data & AI", topics: [
        {
      name: "NumPy",
      link: "https://numpy.org/doc/"
    },
    {
      name: "pandas",
      link: "https://pandas.pydata.org/docs/"
    },
    {
      name: "matplotlib",
      link: "https://matplotlib.org/stable/users/index.html"
    },
    {
      name: "scikit-learn",
      link: "https://scikit-learn.org/stable/"
    },
    {
      name: "Jupyter notebooks",
      link: "https://docs.jupyter.org/en/latest/"
    }] },
    ]
  },
  {
    id: "typescript",
    title: "TypeScript",
    icon: "📘",
    iconBg: "rgba(59,130,246,0.12)",
    type: "skill",
    popular: false,
    isNew: false,
    color: "#3b82f6",
    desc: "Learn TypeScript from basics to advanced type system patterns and tooling.",
    topics: 30,
    phases: [
      { name: "Basics", topics: [
        {
      name: "Types & interfaces",
      link: "https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"
    },
    {
      name: "Type annotations",
      link: "https://www.typescriptlang.org/docs/handbook/2/everyday-types.html#type-annotations"
    },
    {
      name: "Union & intersection types",
      link: "https://www.typescriptlang.org/docs/handbook/2/everyday-types.html#union-types"
    },
    {
      name: "Enums",
      link: "https://www.typescriptlang.org/docs/handbook/enums.html"
    },
    {
      name: "Literal types",
      link: "https://www.typescriptlang.org/docs/handbook/2/everyday-types.html#literal-types"
    }] },
      { name: "Advanced Types", topics: [
        {
      name: "Generics",
      link: "https://www.typescriptlang.org/docs/handbook/2/generics.html"
    },
    {
      name: "Conditional types",
      link: "https://www.typescriptlang.org/docs/handbook/2/conditional-types.html"
    },
    {
      name: "Mapped types",
      link: "https://www.typescriptlang.org/docs/handbook/2/mapped-types.html"
    },
    {
      name: "Template literals",
      link: "https://www.typescriptlang.org/docs/handbook/2/template-literal-types.html"
    },
    {
      name: "infer keyword",
      link: "https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types"
    }] },
      { name: "Tooling", topics: [
        {
      name: "tsconfig.json",
      link: "https://www.typescriptlang.org/docs/handbook/tsconfig-json.html"
    },
    {
      name: "tsc compiler",
      link: "https://www.typescriptlang.org/docs/handbook/compiler-options.html"
    },
    {
      name: "ts-node",
      link: "https://typestrong.org/ts-node/docs/"
    },
    {
      name: "ESLint & Prettier",
      link: "https://typescript-eslint.io/docs/"
    },
    {
      name: "Declaration files",
      link: "https://www.typescriptlang.org/docs/handbook/declaration-files/introduction.html"
    }] },
      { name: "Patterns", topics: [
        {
      name: "Type narrowing",
      link: "https://www.typescriptlang.org/docs/handbook/2/narrowing.html"
    },
    {
      name: "Utility types",
      link: "https://www.typescriptlang.org/docs/handbook/utility-types.html"
    },
    {
      name: "Type predicates",
      link: "https://www.typescriptlang.org/docs/handbook/2/narrowing.html#using-type-predicates"
    },
    {
      name: "Decorators",
      link: "https://www.typescriptlang.org/docs/handbook/decorators.html"
    },
    {
      name: "Module augmentation",
      link: "https://www.typescriptlang.org/docs/handbook/declaration-merging.html#module-augmentation"
    }] },
    ]
  },
  {
    id: "sql",
    title: "SQL",
    icon: "🗃️",
    iconBg: "rgba(124,58,237,0.15)",
    type: "skill",
    popular: false,
    isNew: false,
    color: "#7c3aed",
    desc: "Master SQL from basic queries to advanced performance tuning and database design.",
    topics: 28,
    phases: [
      { name: "Basics", topics: [
        {
      name: "SELECT queries",
      link: "https://www.w3schools.com/sql/sql_select.asp"
    },
    {
      name: "WHERE & filtering",
      link: "https://www.w3schools.com/sql/sql_where.asp"
    },
    {
      name: "ORDER BY & LIMIT",
      link: "https://www.w3schools.com/sql/sql_orderby.asp"
    },
    {
      name: "INSERT, UPDATE, DELETE",
      link: "https://www.w3schools.com/sql/sql_insert.asp"
    },
    {
      name: "Data types",
      link: "https://www.w3schools.com/sql/sql_datatypes.asp"
    }] },
      { name: "Joins & Aggregation", topics: [
        {
      name: "INNER JOIN",
      link: "https://www.w3schools.com/sql/sql_join_inner.asp"
    },
    {
      name: "LEFT / RIGHT JOIN",
      link: "https://www.w3schools.com/sql/sql_join_left.asp"
    },
    {
      name: "GROUP BY",
      link: "https://www.w3schools.com/sql/sql_groupby.asp"
    },
    {
      name: "HAVING",
      link: "https://www.w3schools.com/sql/sql_having.asp"
    },
    {
      name: "Subqueries",
      link: "https://www.w3schools.com/sql/sql_subqueries.asp"
    },
    {
      name: "CTEs",
      link: "https://www.w3schools.com/sql/sql_with.asp"
    }] },
      { name: "Advanced", topics: [
        {
      name: "Window functions",
      link: "https://www.w3schools.com/sql/sql_window_functions.asp"
    },
    {
      name: "Indexes",
      link: "https://www.w3schools.com/sql/sql_create_index.asp"
    },
    {
      name: "Transactions",
      link: "https://www.w3schools.com/sql/sql_transactions.asp"
    },
    {
      name: "Views",
      link: "https://www.w3schools.com/sql/sql_view.asp"
    },
    {
      name: "Stored procedures",
      link: "https://www.w3schools.com/sql/sql_stored_procedures.asp"
    },
    {
      name: "Triggers",
      link: "https://www.w3schools.com/sql/sql_triggers.asp"
    }] },
      { name: "Performance", topics: [
         {
      name: "EXPLAIN & query plans",
      link: "https://www.postgresql.org/docs/current/using-explain.html"
    },
    {
      name: "Index optimization",
      link: "https://use-the-index-luke.com/"
    },
    {
      name: "Normalization",
      link: "https://www.guru99.com/database-normalization.html"
    },
    {
      name: "Partitioning",
      link: "https://www.postgresql.org/docs/current/ddl-partitioning.html"
    },
    {
      name: "Caching strategies",
      link: "https://aws.amazon.com/caching/"
    }] },
    ]
  },
  {
    id: "docker",
    title: "Docker",
    icon: "🐳",
    iconBg: "rgba(6,182,212,0.12)",
    type: "skill",
    popular: false,
    isNew: false,
    color: "#06b6d4",
    desc: "Containerize applications with Docker and learn orchestration fundamentals.",
    topics: 25,
    phases: [
      { name: "Core Concepts", topics: [
        {
      name: "Images vs containers",
      link: "https://docs.docker.com/get-started/overview/"
    },
    {
      name: "Dockerfile",
      link: "https://docs.docker.com/engine/reference/builder/"
    },
    {
      name: "docker build & run",
      link: "https://docs.docker.com/engine/reference/commandline/build/"
    },
    {
      name: "Port mapping",
      link: "https://docs.docker.com/config/containers/container-networking/"
    },
    {
      name: "Volumes",
      link: "https://docs.docker.com/storage/volumes/"
    }] },
      { name: "Docker Compose", topics: [
        {
      name: "docker-compose.yml",
      link: "https://docs.docker.com/compose/compose-file/"
    },
    {
      name: "Multi-container apps",
      link: "https://docs.docker.com/get-started/08_using_compose/"
    },
    {
      name: "Networking",
      link: "https://docs.docker.com/compose/networking/"
    },
    {
      name: "Environment variables",
      link: "https://docs.docker.com/compose/environment-variables/"
    },
    {
      name: "Health checks",
      link: "https://docs.docker.com/compose/compose-file/compose-file-v3/#healthcheck"
    }] },
      { name: "Registry & CI", topics: [
        {
      name: "Docker Hub",
      link: "https://docs.docker.com/docker-hub/"
    },
    {
      name: "Private registries",
      link: "https://docs.docker.com/registry/"
    },
    {
      name: "Tagging strategies",
      link: "https://docs.docker.com/engine/reference/commandline/tag/"
    },
    {
      name: "Build caching",
      link: "https://docs.docker.com/build/cache/"
    },
    {
      name: "Multi-stage builds",
      link: "https://docs.docker.com/build/building/multi-stage/"
    }] },
      { name: "Production", topics: [
        {
      name: "Docker Swarm",
      link: "https://docs.docker.com/engine/swarm/"
    },
    {
      name: "Kubernetes intro",
      link: "https://kubernetes.io/docs/concepts/overview/"
    },
    {
      name: "Security best practices",
      link: "https://docs.docker.com/engine/security/"
    },
    {
      name: "Resource limits",
      link: "https://kubernetes.io/docs/concepts/configuration/manage-resources-containers/"
    },
    {
      name: "Monitoring",
      link: "https://kubernetes.io/docs/tasks/debug/debug-cluster/resource-usage-monitoring/"
    }] },
    ]
  },
  {
    id: "ai-engineer",
    title: "AI Engineer",
    icon: "🤖",
    iconBg: "rgba(236,72,153,0.12)",
    type: "role",
    popular: false,
    isNew: true,
    color: "#ec4899",
    desc: "Build AI-powered applications using LLMs, embeddings, RAG and modern AI tooling.",
    topics: 35,
    phases: [
      { name: "AI Fundamentals", topics: [
        {
      name: "ML basics",
      link: "https://developers.google.com/machine-learning/crash-course"
    },
    {
      name: "Neural networks intro",
      link: "https://www.ibm.com/topics/neural-networks"
    },
    {
      name: "Transformer architecture",
      link: "https://jalammar.github.io/illustrated-transformer/"
    },
    {
      name: "Tokenization",
      link: "https://huggingface.co/docs/transformers/tokenizer_summary"
    },
    {
      name: "Embeddings",
      link: "https://platform.openai.com/docs/guides/embeddings"
    }] },
      { name: "LLMs & Prompting", topics: [
        {
      name: "LLM APIs (OpenAI, Anthropic)",
      link: "https://platform.openai.com/docs/introduction"
    },
    {
      name: "Prompt engineering",
      link: "https://www.promptingguide.ai/"
    },
    {
      name: "Few-shot learning",
      link: "https://www.promptingguide.ai/techniques/fewshot"
    },
    {
      name: "Chain of thought",
      link: "https://www.promptingguide.ai/techniques/cot"
    },
    {
      name: "Structured outputs",
      link: "https://platform.openai.com/docs/guides/structured-outputs"
    }] },
      { name: "RAG & Vector DBs", topics: [
        {
      name: "Retrieval Augmented Generation",
      link: "https://www.pinecone.io/learn/retrieval-augmented-generation/"
    },
    {
      name: "Vector databases",
      link: "https://www.pinecone.io/learn/vector-database/"
    },
    {
      name: "Chunking strategies",
      link: "https://www.pinecone.io/learn/chunking-strategies/"
    },
    {
      name: "Semantic search",
      link: "https://www.pinecone.io/learn/semantic-search/"
    },
    {
      name: "Reranking",
      link: "https://www.pinecone.io/learn/what-is-reranking/"
    }] },
      { name: "Frameworks", topics: [
        {
      name: "LangChain",
      link: "https://docs.langchain.com/"
    },
    {
      name: "LlamaIndex",
      link: "https://docs.llamaindex.ai/"
    },
    {
      name: "Vercel AI SDK",
      link: "https://sdk.vercel.ai/docs"
    },
    {
      name: "Embeddings pipelines",
      link: "https://www.pinecone.io/learn/series/vector-databases-in-production-for-busy-engineers/"
    },
    {
      name: "Fine-tuning basics",
      link: "https://platform.openai.com/docs/guides/fine-tuning"
    }] },
      { name: "Production AI", topics: [
        {
      name: "Evaluation & evals",
      link: "https://platform.openai.com/docs/guides/evals"
    },
    {
      name: "Observability (LangSmith)",
      link: "https://docs.smith.langchain.com/"
    },
    {
      name: "Cost optimization",
      link: "https://platform.openai.com/docs/guides/production-best-practices"
    },
    {
      name: "Safety & guardrails",
      link: "https://platform.openai.com/docs/guides/safety-best-practices"
    },
    {
      name: "Deployment patterns",
      link: "https://www.pinecone.io/learn/series/vector-databases-in-production-for-busy-engineers/"
    }] },
    ]
  },
];

const TABS = ["All", "Role-based", "Skill-based"];

function TopicItem({ topic, state, onToggle }) {
  const displayName = typeof topic === "string" ? topic : topic.name;
  const link = typeof topic === "string" ? null : topic.link; 
  return (
    <div
  className={`topic ${state || ""}`}
  onClick={() => {
    if (link) {
      window.open(link, "_blank");
    } else {
      onToggle("done");
    }
  }}
>
      <div className="topic-check">
        {state === "done" && "✓"}
        {state === "in-progress" && "~"}
        {state === "skip" && "–"}
      </div>
      <span className="topic-name">{displayName}</span>
      <div className="topic-actions" onClick={e => e.stopPropagation()}>
        <div className={`topic-action ${state === "done" ? "active-done" : ""}`} title="Done" onClick={() => onToggle("done")}>✓</div>
        <div className={`topic-action ${state === "in-progress" ? "active-prog" : ""}`} title="In Progress" onClick={() => onToggle("in-progress")}>~</div>
        <div className={`topic-action ${state === "skip" ? "active-skip" : ""}`} title="Skip" onClick={() => onToggle("skip")}>–</div>
      </div>
    </div>
  );
}

function RoadmapDetail({ roadmap, progress, onUpdateProgress, onClose }) {
  const [openPhases, setOpenPhases] = useState(() => roadmap.phases.map((_, i) => i < 2));

  const totalTopics = roadmap.phases.reduce((s, p) => s + p.topics.length, 0);
  const doneCount = Object.values(progress).filter(v => v === "done").length;
  const pct = Math.round((doneCount / totalTopics) * 100);

  const togglePhase = (i) => setOpenPhases(prev => { const n = [...prev]; n[i] = !n[i]; return n; });
  const toggleTopic = (phaseIdx, topicIdx, newState) => {
    const key = `${roadmap.id}-${phaseIdx}-${topicIdx}`;
    const cur = progress[key];
    onUpdateProgress(key, cur === newState ? null : newState);
  };

  return (
    <div className="detail-overlay" onClick={e => e.target === e.currentTarget && onClose()}>
      <div className="detail-modal">
        <div className="detail-header">
          <button className="detail-close" onClick={onClose}>✕</button>
          <div className="detail-title-row">
            <div className="detail-icon" style={{ background: roadmap.iconBg }}>{roadmap.icon}</div>
            <div>
              <div className="detail-title">{roadmap.title}</div>
              <div style={{ color: "var(--muted)", fontSize: "0.88rem", marginTop: 4 }}>{roadmap.desc}</div>
            </div>
          </div>
          <div className="detail-meta">
            <div className="detail-stat"><div className="detail-stat-dot" style={{ background: "var(--accent)" }}></div>{totalTopics} topics</div>
            <div className="detail-stat"><div className="detail-stat-dot" style={{ background: "var(--green)" }}></div>{roadmap.phases.length} phases</div>
            <div className="detail-stat"><div className="detail-stat-dot" style={{ background: "var(--yellow)" }}></div>{doneCount} completed</div>
            {roadmap.isNew && <span className="badge badge-new">New</span>}
            {roadmap.popular && <span className="badge badge-popular">Popular</span>}
            <span className={`badge ${roadmap.type === "role" ? "badge-role" : "badge-skill"}`}>{roadmap.type}</span>
          </div>
        </div>

        <div className="detail-progress-section">
          <div className="detail-progress-header">
            <span className="detail-progress-label">Your Progress</span>
            <span className="detail-progress-pct">{pct}%</span>
          </div>
          <div className="detail-progress-bar">
            <div className="detail-progress-fill" style={{ width: `${pct}%` }}></div>
          </div>
        </div>

        <div className="detail-body">
          <div className="topics-label">Learning Phases</div>
          {roadmap.phases.map((phase, pi) => {
            const phaseDone = phase.topics.filter((_, ti) => progress[`${roadmap.id}-${pi}-${ti}`] === "done").length;
            return (
              <div className="phase" key={pi}>
                <div className="phase-header" onClick={() => togglePhase(pi)}>
                  <div className="phase-num">{pi + 1}</div>
                  <div className="phase-name">{phase.name}</div>
                  <div className="phase-progress">{phaseDone}/{phase.topics.length}</div>
                  <div className={`phase-chevron ${openPhases[pi] ? "open" : ""}`}>▶</div>
                </div>
                {openPhases[pi] && (
                  <div className="phase-topics">
                    {phase.topics.map((topic, ti) => (
                      <TopicItem
                        key={ti}
                        topic={topic}
                        state={progress[`${roadmap.id}-${pi}-${ti}`] || null}
                        onToggle={(newState) => toggleTopic(pi, ti, newState)}
                      />
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

function RoadmapCard({ roadmap, progress, onClick }) {
  const totalTopics = roadmap.phases.reduce((s, p) => s + p.topics.length, 0);
  const doneCount = Object.entries(progress)
    .filter(([k, v]) => k.startsWith(roadmap.id + "-") && v === "done").length;
  const pct = Math.round((doneCount / totalTopics) * 100);

  return (
    <div className="card" onClick={onClick}
      style={{ "--card-color": roadmap.color }}>
      <style>{`.card:hover::before { background: linear-gradient(90deg, ${roadmap.color}, transparent); }`}</style>
      <div className="card-top">
        <div className="card-icon" style={{ background: roadmap.iconBg }}>{roadmap.icon}</div>
        <div className="card-badges">
          {roadmap.isNew && <span className="badge badge-new">New</span>}
          {roadmap.popular && <span className="badge badge-popular">🔥 Hot</span>}
          <span className={`badge ${roadmap.type === "role" ? "badge-role" : "badge-skill"}`}>{roadmap.type}</span>
        </div>
      </div>
      <div className="card-title">{roadmap.title}</div>
      <div className="card-desc">{roadmap.desc}</div>
      <div className="card-footer">
        <div className="card-progress-wrap">
          <div className="progress-bar">
            <div className="progress-fill" style={{ width: `${pct}%`, background: `linear-gradient(90deg, ${roadmap.color}, ${roadmap.color}99)` }}></div>
          </div>
          <span className="progress-text">{pct}%</span>
        </div>
        <span className="card-arrow">→</span>
      </div>
    </div>
  );
}

export default function App() {
  const [activeTab, setActiveTab] = useState("All");
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState(null);
  const [progress, setProgress] = useState(() => {
    try { return JSON.parse(localStorage.getItem("roadmap-progress") || "{}"); }
    catch { return {}; }
  });

  const saveProgress = useCallback((key, val) => {
    setProgress(prev => {
      const next = { ...prev };
      if (val === null) delete next[key];
      else next[key] = val;
      try { localStorage.setItem("roadmap-progress", JSON.stringify(next)); } catch {}
      return next;
    });
  }, []);

  useEffect(() => {
    const handler = (e) => { if (e.key === "Escape") setSelected(null); };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, []);

  const filtered = ROADMAPS.filter(r => {
    const matchTab = activeTab === "All" || (activeTab === "Role-based" && r.type === "role") || (activeTab === "Skill-based" && r.type === "skill");
    const matchSearch = r.title.toLowerCase().includes(search.toLowerCase()) || r.desc.toLowerCase().includes(search.toLowerCase());
    return matchTab && matchSearch;
  });

  const selectedRoadmap = selected ? ROADMAPS.find(r => r.id === selected) : null;

  const totalDone = Object.values(progress).filter(v => v === "done").length;

  return (
    <div className="app">
      <style>{styles}</style>

      <nav className="nav">
        <div className="nav-logo" onClick={() => setSelected(null)}>
          <div className="nav-logo-icon">R</div>
          roadmap.dev
        </div>
        <div className="nav-links">
          <button className={`nav-link ${activeTab === "All" ? "active" : ""}`} onClick={() => setActiveTab("All")}>Roadmaps</button>
          <button className={`nav-link ${activeTab === "Role-based" ? "active" : ""}`} onClick={() => setActiveTab("Role-based")}>Role-based</button>
          <button className={`nav-link ${activeTab === "Skill-based" ? "active" : ""}`} onClick={() => setActiveTab("Skill-based")}>Skill-based</button>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          {totalDone > 0 && (
            <div style={{ fontSize: "0.78rem", fontFamily: "var(--mono)", color: "var(--green)", display: "flex", alignItems: "center", gap: 5 }}>
              <div style={{ width: 6, height: 6, borderRadius: "50%", background: "var(--green)", boxShadow: "0 0 6px var(--green)" }}></div>
              {totalDone} done
            </div>
          )}
          <button className="nav-cta">Sign Up Free</button>
        </div>
      </nav>

      <section className="hero">
        
        <h1>Code<br />Roadmaps</h1>
        <p className="hero-sub">
          Structured learning paths to help you grow as a developer. Pick a roadmap, track your progress, and level up your skills step by step.
        </p>
        <div className="hero-actions">
          <button className="btn-primary" onClick={() => document.getElementById("roadmaps")?.scrollIntoView({ behavior: "smooth" })}>
            Browse Roadmaps →
          </button>
          
        </div>
      </section>

      <div className="search-bar" id="roadmaps">
        <div className="search-wrap">
          <div className="search-icon">🔍</div>
          <input
            className="search-input"
            placeholder="Search roadmaps..."
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
          {!search && <span className="search-kbd">/ to search</span>}
        </div>
      </div>

      <div className="tabs-wrap">
        <div className="tabs">
          {TABS.map(tab => (
            <button key={tab} className={`tab ${activeTab === tab ? "active" : ""}`} onClick={() => setActiveTab(tab)}>
              {tab}
            </button>
          ))}
        </div>
      </div>

      <section className="cards-section">
        <div className="section-header">
          <div className="section-title">
            <div className="section-title-dot"></div>
            {activeTab === "All" ? "All Roadmaps" : activeTab}
          </div>
          <span className="section-count">{filtered.length} roadmaps</span>
        </div>
        <div className="cards-grid">
          {filtered.map(r => (
            <RoadmapCard
              key={r.id}
              roadmap={r}
              progress={progress}
              onClick={() => setSelected(r.id)}
            />
          ))}
          {filtered.length === 0 && (
            <div style={{ gridColumn: "1/-1", textAlign: "center", padding: "60px 20px", color: "var(--muted)" }}>
              <div style={{ fontSize: "2.5rem", marginBottom: 12 }}>🔍</div>
              <div style={{ fontSize: "1rem", fontWeight: 600 }}>No roadmaps found</div>
              <div style={{ fontSize: "0.85rem", marginTop: 6 }}>Try a different search term</div>
            </div>
          )}
        </div>
      </section>

      <footer className="footer">
        <div className="footer-inner">
          <div className="footer-logo">roadmap.dev</div>
          <div className="footer-links">
            <span className="footer-link">Roadmaps</span>
            <span className="footer-link">Guides</span>
            <span className="footer-link">About</span>
            <span className="footer-link">GitHub</span>
            <span className="footer-link">Discord</span>
          </div>
          <div className="footer-copy">© 2025 roadmap.dev</div>
        </div>
      </footer>

      {selectedRoadmap && (
        <RoadmapDetail
          roadmap={selectedRoadmap}
          progress={progress}
          onUpdateProgress={saveProgress}
          onClose={() => setSelected(null)}
        />
      )}
    </div>
  );
}