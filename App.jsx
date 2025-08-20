import './App.css'
import { useState } from "react";
import { Github, Linkedin, Mail, ExternalLink, Menu, X } from "lucide-react";

export default function Portfolio() {
  const [open, setOpen] = useState(false);

  const projects = [
    {
      title: "Smart Schedule",
      description:
        "Dynamic scheduling system with React + Flask + MySQL; heap-based prioritization and calendar view.",
      tech: ["React", "Flask", "MySQL", "Heap DS"],
      live: "#",
      code: "#",
    },
    {
      title: "P2P Share Sim",
      description:
        "Cisco Packet Tracer simulation: peer-to-peer file sharing with custom topology and logging.",
      tech: ["Networking", "Packet Tracer"],
      live: "#",
      code: "#",
    },
    {
      title: "Portfolio Website",
      description:
        "Personal portfolio site built with React; showcases projects, skills, and contact form.",
      tech: ["React", "CSS"],
      live: "#",
      code: "#",
    },
    
  ];

  const skills = [
    "JavaScript",
    "HTML/CSS",
    "Java",
    "Python",
    "C++",
    "MySQL",
    "Data Structures",
  ];

  return (
    <div style={{ fontFamily: "Arial, sans-serif", backgroundColor: "#fdfdfd", color: "#222" }}>
      {/* Header */}
      <header style={{ padding: "1rem", borderBottom: "1px solid #ddd", display: "flex", justifyContent: "space-between" }}>
      
        <nav style={{ display: "flex", gap: "1rem" }}>
          <a href="#about">About</a>
          <a href="#projects">Projects</a>
          <a href="#skills">Skills</a>
          <a href="#contact">Contact</a>
          <a href="#resume">Resume</a>
        </nav>
        <button onClick={() => setOpen(!open)} style={{ display: "none" }}>{open ? <X /> : <Menu />}</button>
      </header>

      {/* Hero */}
      <section id="home" style={{ padding: "3rem 1rem", textAlign: "center" }}>
        
        <h1 style={{ fontSize: "2.5rem", margin: "0.5rem 0" }}>Ashupreet Kaur</h1>
        <p>Final‑year CSE student • Frontend React Developer</p>
        
        <div style={{ marginTop: "1rem", display: "flex", justifyContent: "center", gap: "1rem" }}>
          <a href="https://github.com/"><Github size={18} /></a>
          <a href="https://linkedin.com/"><Linkedin size={18} /></a>
          <a href="mailto:you@example.com"><Mail size={18} /></a>
        </div>
      </section>

      {/* About */}
      <section id="about" style={{ padding: "2rem 1rem", maxWidth: "800px", margin: "0 auto" }}>
        <h2>About</h2>
        <p>
          I am currently pursuing my undergraduate at Chandigarh University. I have foundational knowledge and 
          practical experience in basic programming languages and web development. Excellent problem-solving 
          and analytical capabilities, along with strong teamwork and communication ability. Eager to assist the 
          creation of cutting-edge solutions in a dynamic, growth-oriented atmosphere and contribute to creative 
          engineering projects.
        </p>
      </section>

      {/* Projects */}
      <section id="projects" style={{ padding: "2rem 1rem", maxWidth: "1000px", margin: "0 auto" }}>
        <h2>Projects</h2>
        <div style={{ display: "grid", gap: "1rem", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))" }}>
          {projects.map((p) => (
            <div key={p.title} style={{ border: "1px solid #ddd", borderRadius: "8px", padding: "1rem" }}>
              <h3>{p.title}</h3>
              <p>{p.description}</p>
              <div>
                {p.tech.map((t) => (
                  <span key={t} style={{ fontSize: "0.8rem", border: "1px solid #ccc", borderRadius: "4px", padding: "0.2rem 0.5rem", marginRight: "0.5rem" }}>{t}</span>
                ))}
              </div>
              <div style={{ marginTop: "0.5rem", display: "flex", gap: "0.5rem" }}>
                <a href={p.live} style={{ border: "1px solid #222", padding: "0.3rem 0.7rem", textDecoration: "none" }}>Live <ExternalLink size={14} /></a>
                <a href={p.code} style={{ border: "1px solid #222", padding: "0.3rem 0.7rem", textDecoration: "none" }}>Code <Github size={14} /></a>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Skills */}
      <section id="skills" style={{ padding: "2rem 1rem", maxWidth: "800px", margin: "0 auto" }}>
        <h2>Skills</h2>
        <ul style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem" }}>
          {skills.map((s) => (
            <li key={s} style={{ border: "1px solid #ddd", borderRadius: "4px", padding: "0.3rem 0.6rem" }}>{s}</li>
          ))}
        </ul>
      </section>

      {/* Contact */}
      <section id="contact" style={{ padding: "2rem 1rem", maxWidth: "800px", margin: "0 auto" }}>
        <h2>Contact</h2>
        <form onSubmit={(e) => {
          e.preventDefault();
          const form = new FormData(e.currentTarget);
          const name = form.get("name");
          const email = form.get("email");
          const msg = form.get("message");
          window.location.href = `mailto:you@example.com?subject=Portfolio%20Inquiry%20from%20${encodeURIComponent(name)}&body=${encodeURIComponent(`${msg}\n\nFrom: ${name} <${email}>`)}`;
        }} style={{ display: "grid", gap: "0.5rem" }}>
          <input name="name" required placeholder="Your name" style={{ padding: "0.5rem" }} />
          <input name="email" required type="email" placeholder="Your email" style={{ padding: "0.5rem" }} />
          <textarea name="message" required placeholder="Message" style={{ padding: "0.5rem", minHeight: "100px" }} />
          <button style={{ padding: "0.5rem", background: "#222", color: "white", border: "none" }}>Send Message</button>
        </form>
      </section>

      {/* Footer */}
      <footer style={{ borderTop: "1px solid #ddd", padding: "1rem", textAlign: "center" }}>
        <p>© {new Date().getFullYear()} All rights reserved.</p>
        <div style={{ marginTop: "0.5rem", display: "flex", justifyContent: "center", gap: "1rem" }}>
          <a href="https://github.com/"><Github size={18} /></a>
          <a href="https://linkedin.com/"><Linkedin size={18} /></a>
          <a href="mailto:you@example.com"><Mail size={18} /></a>
        </div>
      </footer>
    </div>
  );
}
