import React from "react";

export default function Home() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    "mainEntity": {
      "@type": "Person",
      "name": "Akarsh Rajput",
      "jobTitle": "Full-Stack & AI Engineer",
      "email": "akarshrajput.01@gmail.com",
      "telephone": "+91-6395714331",
      "url": "https://akarshrajput.com", // Fallback domain
      "sameAs": [
        "https://linkedin.com/in/akarshrajput",
        "https://github.com/akarshrajput"
      ],
      "knowsAbout": [
        "Next.js", "Node.js", "React", "MongoDB", "RestAPI", "AWS", "SEMrush", "JavaScript", "SEO", "System Design", "Jira", "Gitlab",
        "Python", "FastAPI", "Firebase", "LangChain", "RAG", "Vector Databases",
        "Express.js", "Java", "Chatbot", "Kubernetes", "C++", "TypeScript", "SQL", "NoSQL", "Docker", "GitHub Actions", "CI/CD"
      ],
      "alumniOf": {
        "@type": "EducationalOrganization",
        "name": "Lovely Professional University",
        "sameAs": "https://www.lpu.in/"
      },
      "hasCredential": [
        {
          "@type": "EducationalOccupationalCredential",
          "name": "B.Tech in Computer Science"
        }
      ]
    }
  };

  return (
    <>
      {/* JSON-LD Structured Data for Search Engines */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Semantic Resume Structure for Search Engines (SEO) & Screen Readers */}
      <div className="sr-only">
        <header>
          <h1>Akarsh Rajput</h1>
          <p>Full-Stack & AI Engineer</p>
          <div>
            <a href="mailto:akarshrajput.01@gmail.com">akarshrajput.01@gmail.com</a> | 
            <a href="tel:+91-6395714331">+91-6395714331</a> | 
            <a href="https://linkedin.com/in/akarshrajput">linkedin.com/in/akarshrajput</a> | 
            <a href="https://github.com/akarshrajput">github.com/akarshrajput</a>
          </div>
        </header>

        <main>
          <section aria-label="Professional Experience">
            <h2>Experience</h2>
            
            <article>
              <h3>Full-Stack Engineer — NiftyBooks (Remote, Germany)</h3>
              <p><time dateTime="2025-08">Aug 2025</time> – Present</p>
              <p>Tech: Next.js · Node.js · React · MongoDB · RestAPI · AWS · SEMrush · JavaScript · SEO · System Design · Jira · Gitlab</p>
              <ul>
                <li>Delivered 25+ production features across complex editor, reader, and analytics dashboard surfaces, directly accelerating platform feature velocity and improving release stability.</li>
                <li>Owned full bug-resolution lifecycle — reproduction, root-cause analysis, patch deployment, and post-release monitoring — across 250+ issues; eliminated 20+ critical release blockers and reduced regression rate by 30%.</li>
                <li>Songify (Micro Project) — Executed structured SEO, semantic markup, and Core Web Vitals tuning; scaled search impressions by 7000%+ and secured first-page Google rankings for 10+ target keywords within 1 month.</li>
                <li>Coordinated backend delivery across frontend and design teams during high-priority release cycles, compressing cross-team handoff timelines by 20%.</li>
              </ul>
            </article>

            <article>
              <h3>AI & Full-Stack Engineer — Innexora (Noida, India)</h3>
              <p><time dateTime="2024-11">Nov 2024</time> – <time dateTime="2025-07">Jul 2025</time></p>
              <p>Tech: Python · FastAPI · System Design · Next.js · React · Node.js · Firebase · LangChain · RAG · Vector Databases</p>
              <ul>
                <li>Built production-grade RAG pipelines (LLMs, vector databases, contextual embeddings) enabling natural language querying over large enterprise document corpora; reduced retrieval latency by 30% and achieved 95%+ query precision.</li>
                <li>RAG-powered support ticketing system with a custom-trained routing model for automated query classification, context-aware response generation — cutting manual support volume by 50% and mean response time by 50%.</li>
              </ul>
            </article>

            <article>
              <h3>Full-Stack Engineer — Nothing But Adventures (Remote, USA)</h3>
              <p><time dateTime="2023-12">Dec 2023</time> – <time dateTime="2024-09">Sept 2024</time></p>
              <p>Tech: React · Node.js · Express.js · Firebase · Java · Chatbot · RestAPI · Kubernetes</p>
              <ul>
                <li>Designed and launched a full-scale tour travel platform — covering itinerary management, booking flows, user profiles, destination discovery, promotions, and reviews.</li>
                <li>Integrated an LLM-powered conversational agent with automated itinerary synthesis and contextual recommendations; deflected 80% of inbound queries from human agents and enabled personalised trip planning at scale.</li>
              </ul>
            </article>
          </section>

          <section aria-label="Technical Skills">
            <h2>Technical Skills</h2>
            <ul>
              <li><strong>Languages:</strong> C++, Python, Java, JavaScript, TypeScript, SQL, NoSQL</li>
              <li><strong>Frontend:</strong> Next.js, React.js, Tailwind CSS, HTML5, CSS3, SSR, SSG</li>
              <li><strong>Backend:</strong> FastAPI, RestAPI, Node.js, Express.js, Microservices, Async Programming, Pydantic</li>
              <li><strong>AI / ML:</strong> LLMs, LangChain, LangGraph, RAG Pipelines, Vector Databases (Qdrant), Embeddings, Prompt Engineering, Fine-tuning, AI Agents, Structured Outputs, Function Calling</li>
              <li><strong>Databases:</strong> MongoDB, MySQL, Supabase, PostgreSQL, Firebase Firestore & Storage</li>
              <li><strong>DevOps & Tools:</strong> AWS (EC2, S3), Docker, Git, GitHub Actions, CI/CD Pipelines, Kubernetes, Postman</li>
            </ul>
          </section>

          <section aria-label="Projects">
            <h2>Projects</h2>
            
            <article>
              <h3>Procedural Dungeon Generator Pathfinding Visualiser</h3>
              <p><time dateTime="2024-12">Dec 2024</time> – <time dateTime="2025-02">Feb 2025</time></p>
              <p>Tech: C++17 · SFML · CMake · STL</p>
              <ul>
                <li>Engineered a procedural dungeon engine using BSP trees, Bowyer-Watson Delaunay Triangulation, and Kruskal’s MST for room generation and corridor extraction; integrated JPS-optimised A* pathfinding (↓40% node expansions) with a real-time SFML visualiser at 60 FPS.</li>
              </ul>
            </article>

            <article>
              <h3>NL-BI Agent — Hybrid RAG Text-to-SQL Engine</h3>
              <p><time dateTime="2025-06">Jun 2025</time> – <time dateTime="2025-08">Aug 2025</time></p>
              <p>Tech: Python · FastAPI · LangChain · LLMs · Vector DB · SQL</p>
              <ul>
                <li>Built an AI agent that translates free-form natural language into optimised SQL and executes queries across multi-source structured databases; achieved sub-second response times with no SQL knowledge required from end users.</li>
              </ul>
            </article>
          </section>

          <section aria-label="Achievements">
            <h2>Achievements</h2>
            <ul>
              <li>Dean’s List — Ranked in the top 10% of the 2022–2026 graduating batch.</li>
              <li>HackerRank 5-Star — Achieved 5-star ratings in C++, SQL, and Data Structures & Algorithms.</li>
              <li>LeetCode — 700+ problems solved across algorithmic and data structure domains.</li>
            </ul>
          </section>

          <section aria-label="Education">
            <h2>Education</h2>
            <article>
              <h3>Lovely Professional University — B.Tech in Computer Science</h3>
              <p>GPA: 8.42 / 10.0</p>
              <p><time dateTime="2022-08">Aug 2022</time> – <time dateTime="2026-05">May 2026</time></p>
              <p>Coursework: Data Structures & Algorithms, Object-Oriented Design, System Design, Database Systems, Operating Systems</p>
            </article>
          </section>
        </main>
      </div>

      {/* Visible Full Screen PDF Viewer */}
      <div className="pdf-container">
        <object data="/resume.pdf" type="application/pdf">
          {/* Beautiful fallback interface when PDF cannot be rendered (e.g. mobile Safari / Chrome) */}
          <div className="fallback-wrapper">
            <div className="fallback-card">
              <h1>Akarsh Rajput</h1>
              <h2>Full-Stack & AI Engineer</h2>
              <p>Your browser is unable to embed the PDF directly.</p>
              <a href="/resume.pdf" download className="download-btn">
                <span>⬇</span> Download PDF Resume
              </a>
              <div className="contact-links">
                <a href="mailto:akarshrajput.01@gmail.com">Email</a>
                <a href="https://linkedin.com/in/akarshrajput" target="_blank" rel="noopener noreferrer">LinkedIn</a>
                <a href="https://github.com/akarshrajput" target="_blank" rel="noopener noreferrer">GitHub</a>
              </div>
            </div>
          </div>
        </object>
      </div>
    </>
  );
}
