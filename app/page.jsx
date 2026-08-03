import Image from "next/image";
import Navbar from "../Components/Navbar";
import { profile, services, projects, strengths } from "../Data/Site";

export default function Home() {
  return (
    <main>
      <Navbar />

      <section id="home" className="hero">
        <div className="container hero-grid">
          <div className="hero-content">
            <p className="badge">Available for Freelance & Remote Work</p>
            <h1>{profile.headline}</h1>
            <p>{profile.about}</p>

            <div className="buttons">
              <a href="#projects" className="primary-btn">
                View Projects
              </a>
              <a href="#contact" className="secondary-btn">
                Contact Me
              </a>
            </div>

            <div className="skill-tags">
              <span>Next.js</span>
              <span>Data Analysis</span>
              <span>Machine Learning</span>
            </div>
          </div>

          <div className="hero-image">
            <Image
              src="/avatar.png"
              alt="Professional Portfolio Avatar"
              width={450}
              height={560}
              priority
            />
          </div>
        </div>
      </section>

      <section id="services" className="section light">
        <SectionTitle
          small="My Services"
          title="Digital solutions for businesses"
          text="I combine websites, dashboards, and AI ideas to solve real business problems."
        />

        <div className="container cards">
          {services.map((item, index) => (
            <div className="card" key={item.title}>
              <span>{index + 1}</span>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="projects" className="section dark">
        <SectionTitle
          small="Featured Projects"
          title="Projects that show professional thinking"
          text="Each project is designed to show skill, problem-solving, and business value."
          dark
        />

        <div className="container project-list">
          {projects.map((item) => (
            <div className="project-card" key={item.title}>
              <small>{item.tag}</small>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="about" className="section cyan">
        <div className="container about-grid">
          <div>
            <p className="small">Why Work With Me</p>
            <h2>I do not just code, I solve business problems</h2>
            <p>
              My goal is to help businesses look professional, save time,
              understand their data, and use smart digital solutions.
            </p>
          </div>

          <div className="strengths">
            {strengths.map((item) => (
              <div key={item}>✓ {item}</div>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className="section dark center">
        <SectionTitle
          small="Contact"
          title="Let’s build something professional"
          text="Share your project idea, budget, and deadline. I will reply with a clear plan."
          dark
        />

        <div className="buttons center-buttons">
          <a href={`mailto:${profile.email}`} className="primary-btn">
            Email Me
          </a>
          <a href={profile.whatsapp} className="secondary-btn" target="_blank">
            WhatsApp
          </a>
        </div>
      </section>

      <footer>
        © {new Date().getFullYear()} {profile.name}. Built with Next.js.
      </footer>
    </main>
  );
}

function SectionTitle({ small, title, text, dark }) {
  return (
    <div className={`section-title ${dark ? "white" : ""}`}>
      <p>{small}</p>
      <h2>{title}</h2>
      <span>{text}</span>
    </div>
  );
}