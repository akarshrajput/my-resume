import React from "react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Projects | Akarsh Rajput",
  description: "A curated list of engineering projects developed by Akarsh Rajput, Full-Stack & AI Engineer.",
  keywords: ["Akarsh Rajput", "Projects", "Software Engineer Portfolio", "AI Projects", "Full-Stack Projects"],
};

export default function Projects() {
  const projects = [
    {
      title: "GitHub Projects",
      description: "Explore my open-source repositories including the Procedural Dungeon Generator Visualiser (BSP trees, Delaunay triangulation in C++) and NL-BI Agent (Hybrid RAG Text-to-SQL engine in Python).",
      tech: ["C++17", "Python", "FastAPI", "RAG", "LangChain", "SQL"],
      link: "https://github.com/akarshrajput",
    },
    {
      title: "Somana",
      description: "A digital web solution and SaaS application platform designed for high-performance and seamless user experiences.",
      tech: ["Next.js", "TypeScript", "React", "Vanilla CSS"],
      link: "https://somana.in",
    },
    {
      title: "Nothing But Adventures",
      description: "Designed and launched a full-scale tour travel platform covering itinerary management, booking flows, user profiles, and reviews. Integrated an LLM conversational agent deflecting 80% of support queries.",
      tech: ["React", "Node.js", "Express.js", "Firebase", "Kubernetes", "LLM"],
      link: "https://nothingbutadventures.com",
    },
    {
      title: "Songify (Micro Project)",
      description: "Executed structured SEO, semantic markup, and Core Web Vitals tuning; scaled search impressions by 7000%+ and secured first-page Google rankings for 10+ target keywords within 1 month.",
      tech: ["SEO", "Semantic HTML", "SEMrush", "Core Web Vitals"],
      link: "https://songify.fun",
    },
    {
      title: "Hotel Table",
      description: "A highly responsive, custom frontend application optimized for hotel table bookings, seat selection, and user reservation management.",
      tech: ["React", "CSS3", "JavaScript", "Vercel"],
      link: "https://hotel-table-frontend2.vercel.app/",
    }
  ];

  return (
    <div className="projects-page">
      <header className="projects-header">
        <h1>Projects</h1>
        <p>A curated list of my software engineering and AI projects.</p>
        <a href="/" className="back-link">
          ← Back to Resume
        </a>
      </header>
      <main className="projects-list">
        {projects.map((project, index) => (
          <a
            key={index}
            href={project.link}
            target="_blank"
            rel="noopener noreferrer"
            className="project-card"
          >
            <div className="project-content">
              <h2>{project.title}</h2>
              <p>{project.description}</p>
              <div className="project-tech">
                {project.tech.map((t, idx) => (
                  <span key={idx} className="tech-badge">
                    {t}
                  </span>
                ))}
              </div>
            </div>
            <span className="arrow">↗</span>
          </a>
        ))}
      </main>
    </div>
  );
}
