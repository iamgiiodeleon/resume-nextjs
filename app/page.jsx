"use client";

import { useEffect } from 'react';
import PixelScene from './scene';

const technical = [
  'Website support and maintenance (WordPress, Shopify, Webflow, Wix, Squarespace, headless)',
  'WordPress development (Elementor, WooCommerce)',
  'Website launches, DNS and domain management (almost 100 sites launched)',
  'Plugin and theme updates, backups and rollbacks, malware cleanup',
  'Speed optimization and troubleshooting',
  'Hosting platforms (cPanel, Cloudways, Cloudflare)',
  'HTML and CSS',
  'QA and website testing (desktop, mobile, forms, checkout)'
];

const seo = [
  'On-page SEO (audits, meta tags, content optimization, internal linking)',
  'Off-page SEO (link building)',
  'Google Analytics 4, Google Tag Manager, Google Search Console',
  'Google Ads and conversion tracking',
  'Semrush and Ahrefs'
];

const management = [
  'Team management and task assignment',
  'Ticket management and support triage',
  'Process documentation and SOP creation',
  'MS Office and Google Sheets',
  'Product listing and eCommerce tools (eBay, Amazon, AutoDS, Inkfrog, Zik, DSM)'
];

const personal = [
  'Fluent in English',
  'Strong attention to detail',
  'Multitasking and working under pressure',
  'Analytical and logical thinking',
  'Research, planning and organizational skills',
  'Fast learner, flexible'
];

const experience = [
  {
    role: 'Front-End Web Developer / Website Support / Launch Specialist',
    company: null,
    dates: '2022 – Present',
    desc: 'Front-end development, website support, and site launches.'
  },
  {
    role: 'Front-End Web Developer / SEO Specialist / Team Leader',
    company: 'Outspark Agency',
    dates: '2020 – 2022',
    desc: 'Front-end web development, SEO, and team leadership.'
  },
  {
    role: 'Virtual Assistant / Amazon and eBay Lister / Shop Manager',
    company: null,
    dates: '2016 – 2020',
    desc: 'Virtual assistance, product listing, and shop management.'
  },
  {
    role: 'Customer Service Representative',
    company: 'Verizon / T-Mobile',
    dates: '2014 – 2016',
    desc: 'Customer service and support.'
  }
];

const skillGroups = [
  { title: 'Technical', items: technical },
  { title: 'SEO and Analytics', items: seo },
  { title: 'Management and Admin', items: management },
  { title: 'Personal', items: personal }
];

function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll('.reveal');
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );
    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);
}

export default function ResumePage() {
  useReveal();
  return (
    <main className="resume">
      <PixelScene />
      <div className="scanlines" aria-hidden="true" />

      <nav className="top-nav">
        <a href="#top" className="brand" aria-label="Back to top">
          GL
        </a>
        <div className="nav-links">
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#experience">Experience</a>
          <a href="#education">Education</a>
          <a href="#contact">Contact</a>
        </div>
      </nav>

      <header id="top" className="hero">
        <svg className="coin" viewBox="0 0 8 8" aria-hidden="true">
          <path d="M2,0 H6 V1 H7 V2 H8 V6 H1 V7 H2 V8 H6 V7 H1 V2 H2 Z" fill="#ffd23f" />
          <rect x="3" y="3" width="2" height="2" fill="#8a6d00" />
        </svg>
        <h1 className="name reveal d1">Giovanni Glenn de Leon</h1>
        <div className="title reveal d2">Website Support Developer</div>
        <div className="contact reveal d3">
          <span>Biñan, Laguna, Philippines</span>
          <a href="mailto:giiodeleon@gmail.com">giiodeleon@gmail.com</a>
          <a href="https://github.com/iamgiiodeleon" target="_blank" rel="noreferrer">
            github.com/iamgiiodeleon
          </a>
        </div>
      </header>

      <section id="about" className="section reveal">
        <h2>Summary</h2>
        <p className="summary">
          Experienced website support developer looking to grow with a team that values hard work
          and attention to detail. I bring 5+ years of hands-on experience with WordPress, Shopify
          and other platforms, SEO, QA and site launches, and I take ownership of getting tasks
          done properly.
        </p>
      </section>

      <section id="skills" className="section reveal">
        <h2>Skills</h2>
        <div className="skills-grid">
          {skillGroups.map((group) => (
            <div key={group.title} className="skills-group">
              <h3>{group.title}</h3>
              <div className="chips">
                {group.items.map((skill) => (
                  <span key={skill} className="chip">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section id="experience" className="section reveal">
        <h2>Experience</h2>
        <div className="timeline">
          {experience.map((job) => (
            <div key={job.role + job.dates} className="job">
              <div className="job-main">
                <h3>{job.role}</h3>
                {job.company && <p className="company">{job.company}</p>}
                <p className="desc">{job.desc}</p>
              </div>
              <span className="dates">{job.dates}</span>
            </div>
          ))}
        </div>
      </section>

      <section id="education" className="section reveal">
        <h2>Education</h2>
        <div className="education">
          <h3>Bachelor of Arts in Political Science (4th Year)</h3>
          <p>University of Perpetual Help System Laguna, Sto. Niño, Biñan City, Laguna</p>
        </div>
      </section>

      <section id="contact" className="section contact-section reveal">
        <h2>Contact</h2>
        <div className="contact-links">
          <a href="mailto:giiodeleon@gmail.com">giiodeleon@gmail.com</a>
          <a href="https://github.com/iamgiiodeleon" target="_blank" rel="noreferrer">
            github.com/iamgiiodeleon
          </a>
        </div>
      </section>

      <footer className="footer">
        <span>© {new Date().getFullYear()} Giovanni Glenn de Leon</span>
      </footer>
    </main>
  );
}
