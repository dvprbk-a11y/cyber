import { useState } from 'react';

const offerings = [
  {
    title: 'Web Development',
    description: 'Modern React applications, responsive interfaces, and fast frontend experiences that help businesses grow online.',
  },
  {
    title: 'Cybersecurity',
    description: 'Security-focused development, vulnerability assessment, and secure architecture for web projects.',
  },
  {
    title: 'Consulting & Strategy',
    description: 'Practical advice for secure deployment, threat modeling, and digital transformation readiness.',
  },
];

const projects = [
  {
    title: 'Secure Portfolio Platform',
    description: 'A polished React portfolio demonstrating secure form handling and responsive design.',
    tags: ['React', 'Security', 'Responsive'],
  },
  {
    title: 'Company Dashboard',
    description: 'A data-rich admin dashboard built with reusable components and performance-first UI.',
    tags: ['React', 'Charts', 'UX'],
  },
  {
    title: 'Security Automation Toolkit',
    description: 'A toolkit for automating vulnerability scanning and reporting across web assets.',
    tags: ['Cybersecurity', 'Automation', 'Tools'],
  },
];

function App() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    alert(`Thanks ${form.name}! Your message has been sent.`);
    setForm({ name: '', email: '', message: '' });
  };

  return (
    <div className="page-shell">
      <header className="hero">
        <div className="hero-content">
          <img
            className="profile-avatar"
            src="jj.jpeg"
            alt="Profile"
          />
          <span className="eyebrow">Web Development & Cybersecurity</span>
          <h1>Building secure digital products with polished user experiences.</h1>
          <p>
            I design and develop websites that are beautiful, effective, and resistant to security risks.
            My work combines frontend development with cybersecurity best practices.
          </p>
          <a className="cta-button" href="#contact">Work together</a>
        </div>
      </header>

      <main>
        <section className="section intro">
          <div>
            <h2><a href="https://www.paddyprocurement.ap.gov.in/CSPPS/" target='-blank'>Paddy</a></h2>
            <p>
              I specialize in web development and cybersecurity, helping businesses launch products with confidence.
              From compelling interfaces to secure deployments, I ensure digital experiences are both attractive and resilient.
            </p>
          </div>

          <div className="offerings-grid">
            {offerings.map((item) => (
              <article className="offer-card" key={item.title}>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="section skills">
          <h2>Core Skills</h2>
          <div className="skill-grid">
            <span><a href='https://react.dev/'>React.js</a></span>
            <span><a href='dvp.pdf' target='-blank'>Frontend architecture</a></span>
            <span>Responsive UI</span>
            <span>Secure coding</span>
            <span>Penetration testing</span>
            <span>Threat modeling</span>
          </div>
        </section>

        <section className="section projects" id="projects">
          <h2>Featured Projects</h2>
          <div className="project-grid">
            {projects.map((project) => (
              <article className="project-card" key={project.title}>
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <div className="project-tags">
                  {project.tags.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="section contact" id="contact">
          <div>
            <h2>Contact Me</h2>
            <p>Reach out for collaboration on web development, security reviews, or technology consulting.</p>
          </div>
          <form className="contact-form" onSubmit={handleSubmit}>
            <label>
              Name
              <input type="text" name="name" value={form.name} onChange={handleChange} required />
            </label>
            <label>
              Email
              <input type="email" name="email" value={form.email} onChange={handleChange} required />
            </label>
            <label>
              Message
              <textarea name="message" value={form.message} onChange={handleChange} required rows="5" />
            </label>
            <button type="submit">Send Message</button>
          </form>
        </section>
      </main>

      <footer className="footer">
        <p>© 2026 WebDev & Cybersecurity Portfolio.</p>
      </footer>
    </div>
  );
}

export default App;
