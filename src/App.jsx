import "./App.css";
import dailyMailImage from "./assets/images/daily-mail.png";
import phoneAppImage from "./assets/images/phoneapp.jpeg";
import project404Image from "./assets/images/proj404.png";
import sentinelsImage from "./assets/images/sentinels-launch.png";

const projects = [
  {
    name: "Phone Application",
    link: "https://www.behance.net/gallery/259620133/Phone-Application",
    image: phoneAppImage,
  },
  {
    name: "Website Redesign to Daily Mail Online",
    link: "https://www.behance.net/gallery/198658067/Website-Redesign-to-Daily-Mail-Online-(Project)",
    image: dailyMailImage,
  },
  {
    name: "eSports Team Website",
    link: "https://www.behance.net/gallery/197979361/eSports-Team-Website-(Prelims-Exam)",
    image: sentinelsImage,
  },
  {
    name: "Project 404 - Prologue",
    link: "https://shai-22.github.io/storygame/",
    image: project404Image,
  },
];

const services = [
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

  if (type === "github") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M12 .9a11.1 11.1 0 0 0-3.51 21.63c.56.1.76-.24.76-.54v-2.1c-3.1.67-3.76-1.32-3.76-1.32-.5-1.28-1.23-1.62-1.23-1.62-1.01-.69.08-.68.08-.68 1.12.08 1.71 1.15 1.71 1.15 1 .1.76 2.19 3.46 1.55.1-.72.39-1.21.7-1.49-2.47-.28-5.06-1.24-5.06-5.5 0-1.22.44-2.21 1.15-2.99-.12-.28-.5-1.41.11-2.94 0 0 .94-.3 3.05 1.14a10.6 10.6 0 0 1 5.55 0c2.11-1.44 3.05-1.14 3.05-1.14.61 1.53.23 2.66.11 2.94.71.78 1.15 1.77 1.15 2.99 0 4.27-2.6 5.21-5.08 5.49.4.35.75 1.02.75 2.06v3.06c0 .3.2.65.77.54A11.1 11.1 0 0 0 12 .9Z" />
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
        </nav>
        <a className="hire-button" href="#contact">Contact Me</a>
      </header>

      <main>
        <section className="hero" id="home">
          <div className="social-links">
            <a href="https://www.behance.net/shailaabenes" target="_blank" rel="noreferrer" aria-label="Behance"><SocialIcon type="behance" /></a>
            <a href="https://github.com/shai-22" target="_blank" rel="noreferrer" aria-label="GitHub"><SocialIcon type="github" /></a>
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
            <p>Explore my projects on Behance and GitHub.</p>
            <span className="title-line" />
          </div>

          <div className="project-list">
            {projects.map((project, index) => (
              <article className={`project-card card-${index + 1}`} key={project.name}>
                <img src={project.image} alt="" />
                <a
                  className="project-overlay"
                  href={project.link}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`View ${project.name}`}
                >
                  <h3>{project.name}</h3>
                  <span className="project-link">View project <b>↗</b></span>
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
          <a href="https://github.com/shai-22" target="_blank" rel="noreferrer" aria-label="GitHub"><SocialIcon type="github" /></a>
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
