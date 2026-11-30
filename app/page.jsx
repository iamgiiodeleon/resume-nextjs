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

export default function ResumePage() {
  return (
    <main className="resume">
      <header>
        <h1 className="name">Giovanni Glenn de Leon</h1>
        <div className="title">Website Support Developer</div>
        <div className="contact">
          <span>Biñan, Laguna, Philippines</span>
          <a href="mailto:giiodeleon@gmail.com">giiodeleon@gmail.com</a>
          <a href="https://github.com/giiodeleon" target="_blank" rel="noreferrer">
            github.com/giiodeleon
          </a>
        </div>
      </header>

      <section>
        <h2>Summary</h2>
        <p className="summary">
          Experienced website support developer looking to grow with a team that values hard work
          and attention to detail. I bring 5+ years of hands-on experience with WordPress, Shopify
          and other platforms, SEO, QA and site launches, and I take ownership of getting tasks
          done properly.
        </p>
      </section>

      <section>
        <h2>Skills</h2>
        <div className="skills-group">
          <h3>Technical</h3>
          <div className="chips">
            {technical.map((skill) => (
              <span key={skill} className="chip">
                {skill}
              </span>
            ))}
          </div>
        </div>
        <div className="skills-group">
          <h3>SEO and Analytics</h3>
          <div className="chips">
            {seo.map((skill) => (
              <span key={skill} className="chip">
                {skill}
              </span>
            ))}
          </div>
        </div>
        <div className="skills-group">
          <h3>Management and Admin</h3>
          <div className="chips">
            {management.map((skill) => (
              <span key={skill} className="chip">
                {skill}
              </span>
            ))}
          </div>
        </div>
        <div className="skills-group">
          <h3>Personal</h3>
          <div className="chips">
            {personal.map((skill) => (
              <span key={skill} className="chip">
                {skill}
              </span>
            ))}
          </div>
        </div>
      </section>

      <section>
        <h2>Experience</h2>
        {experience.map((job) => (
          <div key={job.role + job.dates} className="job">
            <div>
              <h3>{job.role}</h3>
              {job.company && <p className="company">{job.company}</p>}
              <p className="desc">{job.desc}</p>
            </div>
            <span className="dates">{job.dates}</span>
          </div>
        ))}
      </section>

      <section>
        <h2>Education</h2>
        <div className="education">
          <h3>Bachelor of Arts in Political Science (4th Year)</h3>
          <p>University of Perpetual Help System Laguna, Sto. Niño, Biñan City, Laguna</p>
        </div>
      </section>
    </main>
  );
}
