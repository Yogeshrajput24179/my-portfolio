
"use client";

import { useEffect, useState } from "react";
import axios from "axios";
import {
  Github,
  ExternalLink,
  Loader2,
  FolderGit2,
} from "lucide-react";
import styles from "./Projects.module.css";

const fallbackProjects = [

  {
    _id: "3",
    title: "BharatCrafts",
    description:
      "Built a full-stack e-commerce platform to promote and sell handcrafted products. Features include user authentication, product management, shopping cart, order tracking, admin inventory management, and order history.",
    techStack: [
      "React.js",
      "Node.js",
      "Express.js",
      "MongoDB",
      "REST API",
    ],
    githubUrl: "https://yogeshrajput24179.github.io/FuULLSTACK-WEBSITE-BHARATCRAFTS/",
    liveUrl: "",
    featured: true,
  },
  {
    _id: "1",
    title: "Gym Management System",
    description:
      "Developed a gym management platform with member management, attendance tracking, trainer dashboards, and membership management. Focused on reusable UI components and efficient backend integration.",
    techStack: [
      "Next.js",
      "Node.js",
      "MySQL",
      "Prisma",
      "Tailwind CSS",
    ],
    githubUrl: "https://gym-management-frontend-lime.vercel.app/",
    liveUrl: "",
    featured: true,
  },
  {
    _id: "2",
    title: "Karigar",
    description:
      "Created a responsive business website designed to promote local artisans and their products. Focused on clean UI, responsive layouts, accessibility, and cross-browser compatibility.",
    techStack: [
      "React.js",
      "JavaScript",
      "Bootstrap",
      "CSS3",
    ],
    githubUrl: "https://yogeshrajput24179.github.io/karigarupdated",
    liveUrl: "",
    featured: false,
  },
];

export default function Projects() {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let isMounted = true;

    const fetchProjects = async () => {
      try {
        const res = await axios.get("/api/projects");

        if (isMounted) {
          const data = Array.isArray(res.data)
            ? res.data
            : [];

          setProjects(data.length > 0 ? data : fallbackProjects);
        }
      } catch (error) {
        console.error("Failed to fetch projects:", error);

        if (isMounted) {
          setProjects(fallbackProjects);
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    fetchProjects();

    return () => {
      isMounted = false;
    };
  }, []);

  return (
    <section
      id="projects"
      className="section"
      style={{
        background: "var(--bg2)",
        maxWidth: "100%",
        padding: "100px 0",
      }}
    >
      <div
        style={{
          maxWidth: 1100,
          margin: "0 auto",
          padding: "0 32px",
        }}
      >
        <div className="section-label">My Work</div>

        <h2 className="section-title">
          Projects I've built
        </h2>

        <p
          style={{
            color: "var(--text2)",
            marginTop: 12,
            marginBottom: 40,
            maxWidth: 600,
            lineHeight: 1.7,
          }}
        >
          A collection of applications and solutions I've
          developed using modern frontend and backend
          technologies.
        </p>

        {loading ? (
          <div className={styles.loading}>
            <Loader2
              size={28}
              className={styles.spinner}
            />
            <span>Loading projects...</span>
          </div>
        ) : (
          <div className={styles.grid}>
            {projects.map((project, i) => (
              <ProjectCard
                key={project._id || project.id || i}
                project={project}
                index={i}
              />
            ))}
          </div>
        )}

        <div className={styles.footer}>
          <a
            href="https://github.com/Yogeshrajput24179"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-outline"
          >
            <Github size={16} />
            View All on GitHub
            <ExternalLink size={14} />
          </a>
        </div>
      </div>
    </section>
  );
}

function ProjectCard({ project, index }) {
  const techStack = Array.isArray(project.techStack)
    ? project.techStack
    : [];

  return (
    <div
      className={styles.card}
      style={{
        animationDelay: `${index * 100}ms`,
      }}
    >
      <div className={styles.topLine} />

      <div className={styles.cardTop}>
        <div className={styles.folderIcon}>
          <FolderGit2
            size={38}
            strokeWidth={1.5}
          />
        </div>

        <div className={styles.links}>
          {project.githubUrl &&
            project.githubUrl !== "#" && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.iconLink}
                title="View Source Code"
                aria-label={`View ${project.title} source code`}
              >
                <Github size={18} />
              </a>
            )}

          {project.liveUrl &&
            project.liveUrl !== "#" && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.iconLink}
                title="Live Demo"
                aria-label={`View ${project.title} live demo`}
              >
                <ExternalLink size={18} />
              </a>
            )}
        </div>
      </div>

      <h3 className={styles.title}>
        {project.title}
      </h3>

      <p className={styles.desc}>
        {project.description}
      </p>

      <div className={styles.techRow}>
        {techStack.map((tech) => (
          <span
            key={tech}
            className={styles.tech}
          >
            {tech}
          </span>
        ))}
      </div>
    </div>
  );
}
