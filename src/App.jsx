import { useState } from "react";
import "./App.css";

const projects = [
  {
    name: "Phone Application",
    category: "App",
    link: "https://www.behance.net/gallery/259620133/Phone-Application",
  },
  {
    name: "Website Redesign to Daily Mail Online",
    category: "Website",
    link: "https://www.behance.net/gallery/198658067/Website-Redesign-to-Daily-Mail-Online-(Project)",
  },
  {
    name: "Artist Website",
    category: "Website",
    link: "https://www.behance.net/gallery/198315525/Artist-Website",
  },
  {
    name: "eSports Team Website",
    category: "Website",
    link: "https://www.behance.net/gallery/197979361/eSports-Team-Website-(Prelims-Exam)",
  },
  {
    name: "Pharmaceutical Business Website",
    category: "Website",
    link: "https://www.behance.net/gallery/196990633/Pharmaceutical-Business-Website",
  },
  {
    name: "A Personal Professional Website",
    category: "Website",
    link: "https://www.behance.net/gallery/196396395/A-Personal-Professional-Website",
  },
];

const services = [
  {
    name: "Data Analytics",
    icon: "▥",
    description: "Finding useful insights in data and presenting them clearly.",
  },
  {
    name: "UI/UX Design",
    icon: "✦",
    description: "Designing simple, welcoming experiences for people to use.",
  },
  {
    name: "Web Development",
    icon: "</>",
    description: "Building responsive websites for different screen sizes.",
  },
  {
    name: "Collaboration",
    icon: "◎",
    description: "Sharing ideas, communicating, and working well as a team.",
  },
];

function SocialIcon({ type }) {
  if (type === "behance") {
    return (
      <svg viewBox="0 0 32 20" aria-hidden="true">
        <text x="1" y="16" fontFamily="Arial, sans-serif" fontSize="16" fontWeight="700">Bē</text>
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="6.5" cy="7" r="1.5" fill="currentColor" />
      <path d="M5 10h3v9H5zm6 0h3v1.3c.6-.9 1.6-1.6 3.2-1.6 2.8 0 3.8 1.8 3.8 4.5V19h-3v-4.3c0-1.2-.3-2.2-1.6-2.2s-2.2 1.1-2.2 2.5V19h-3z" fill="currentColor" />
    </svg>
  );
}

function App() {
  const [category, setCategory] = useState("All");

  const visibleProjects =
    category === "All"
      ? projects
      : projects.filter((project) => project.category === category);

  function sendMessage(event) {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);
    const name = formData.get("name");
    const email = formData.get("email");
    const message = formData.get("message");
    const subject = `Portfolio message from ${name}`;
    const body = `Name: ${name}\nEmail: ${email}\n\n${message}`;

    window.location.href =
      `mailto:shai.abenes@gmail.com?subject=${encodeURIComponent(subject)}` +
      `&body=${encodeURIComponent(body)}`;
  }

  return (
    <div className="page">
      <header className="header">
        <a className="logo" href="#home">
          <span className="logo-dot" />
          SMCA
        </a>
        <nav aria-label="Main navigation">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#services">Services</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </nav>
        <a className="hire-button" href="#contact">Hire Me</a>
      </header>

      <main>
        <section className="hero" id="home">
          <div className="social-links">
            <a href="https://www.behance.net/shailaabenes" target="_blank" rel="noreferrer" aria-label="Behance"><SocialIcon type="behance" /></a>
            <a href="https://www.linkedin.com/in/smca20040722" target="_blank" rel="noreferrer" aria-label="LinkedIn"><SocialIcon type="linkedin" /></a>
            <a href="#contact" aria-label="Contact">✉</a>
          </div>
          <div className="hero-copy">
            <p className="eyebrow">HELLO, I’M SHAILA</p>
            <h1>Creating for<br />the <span>digital world.</span></h1>
            <p className="intro">
              I’m a student from the Philippines who enjoys making websites
              and app experiences.
            </p>
            <a className="button" href="#about">Learn more</a>
          </div>
          <div className="hero-art" aria-label="Shaila monogram illustration">
            <div className="art-circle">
              <span>Shai</span>
            </div>
            <span className="art-sparkle sparkle-one">✳</span>
            <span className="art-sparkle sparkle-two">✦</span>
            <div className="art-caption">DESIGNING WITH CARE</div>
          </div>
        </section>

        <section className="about section" id="about">
          <div className="section-title">
            <h2>About Me</h2>
            <p>A little about who I am and what I enjoy creating.</p>
            <span className="title-line" />
          </div>
          <div className="about-content">
            <div className="about-heading">
              <p className="eyebrow">A LITTLE ABOUT ME</p>
              <h3>Building with<br />curiosity and care.</h3>
              <span className="small-line" />
              <a className="button" href="#contact">Contact me</a>
            </div>
            <div className="about-text">
              <p>
                I enjoy exploring how a good idea can become a clear and
                welcoming website or app.
              </p>
              <p>
                My portfolio includes website designs, an app project, and
                other creative work. Take a look and visit Behance for details.
              </p>
            </div>
            <div className="about-art" aria-hidden="true">
              <div className="browser-card">
                <div className="browser-top"><i /><i /><i /></div>
                <div className="browser-content">
                  <span>MY CREATIVE SPACE</span>
                  <b>Ideas into<br />experiences.</b>
                  <div className="browser-shape" />
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="services section" id="services">
          <div className="section-title">
            <p className="eyebrow">HOW I CAN HELP</p>
            <h2>What I do</h2>
            <p>A few areas I enjoy working in.</p>
            <span className="title-line" />
          </div>
          <div className="service-list">
            {services.map((service) => (
              <article className="service-card" key={service.name}>
                <span className="service-icon" aria-hidden="true">{service.icon}</span>
                <h3>{service.name}</h3>
                <p>{service.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="projects section" id="projects">
          <div className="section-title">
            <p className="eyebrow">A FEW THINGS I’VE MADE</p>
            <h2>My Portfolio</h2>
            <p>Explore my projects, then open the full work on Behance.</p>
            <span className="title-line" />
          </div>

          <div className="filters" aria-label="Filter projects">
            {["All", "Website", "App", "Other"].map((item) => (
              <button
                className={category === item ? "filter active" : "filter"}
                key={item}
                onClick={() => setCategory(item)}
              >
                {item}
              </button>
            ))}
          </div>

          <div className="project-list">
            {visibleProjects.map((project, index) => (
              <article className={`project-card card-${index + 1}`} key={project.name}>
                <span className="project-category">{project.category}</span>
                <h3>{project.name}</h3>
                <a className="project-link" href={project.link} target="_blank" rel="noreferrer">
                  View project <span>↗</span>
                </a>
              </article>
            ))}
          </div>
        </section>

        <section className="contact section" id="contact">
          <h2>Stay In Touch</h2>
          <p>Have a project or idea? Send me a message.</p>
          <form className="contact-form" onSubmit={sendMessage}>
            <label>
              Your name
              <input name="name" type="text" placeholder="Your name" required />
            </label>
            <label>
              Your email
              <input name="email" type="email" placeholder="you@example.com" required />
            </label>
            <label className="message-field">
              Your message
              <textarea name="message" rows="5" placeholder="What would you like to talk about?" required />
            </label>
            <button className="button" type="submit">Send message</button>
          </form>
          <p className="hint">This opens your email app and prepares a message to shai.abenes@gmail.com.</p>
        </section>
      </main>

      <footer className="footer">
        <div className="footer-social">
          <a href="https://www.behance.net/shailaabenes" target="_blank" rel="noreferrer" aria-label="Behance"><SocialIcon type="behance" /></a>
          <a href="https://www.linkedin.com/in/smca20040722" target="_blank" rel="noreferrer" aria-label="LinkedIn"><SocialIcon type="linkedin" /></a>
          <a href="#home">Back to top ↑</a>
        </div>
        <a className="footer-logo" href="#home"><span className="logo-dot" />Shaila</a>
        <div className="footer-contact">
          <a className="footer-email" href="mailto:shai.abenes@gmail.com">shai.abenes@gmail.com</a>
          <a className="footer-phone" href="tel:+639498026077">(+63) 949-802-6077</a>
        </div>
      </footer>
    </div>
  );
}

export default App;
