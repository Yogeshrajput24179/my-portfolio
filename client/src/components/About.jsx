
import styles from "./About.module.css";
import { Code2, Cpu, Globe } from "lucide-react";

const stats = [
  { value: "2+", label: "Years Experience" },
  { value: "3+", label: "Projects Built" },
  { value: "1,000+", label: "Users Supported" },
  { value: "25%", label: "Performance Improved" },
];

const pillars = [
  {
    icon: <Code2 size={18} />,
    title: "Frontend Development",
    desc: "React.js, Next.js, TypeScript, Tailwind CSS",
  },
  {
    icon: <Cpu size={18} />,
    title: "Backend Development",
    desc: "Node.js, Express.js, REST APIs, MySQL",
  },
  {
    icon: <Globe size={18} />,
    title: "Full-Stack Development",
    desc: "End-to-end development, authentication, optimization",
  },
];

export default function About() {
  return (
    <section id="about" className="section">
      <div className="section-label">About Me</div>

      <div className={styles.grid}>
        {/* About Text */}
        <div className={styles.text}>
          <h2 className="section-title" style={{ marginBottom: 24 }}>
            Building the web,
            <br />
            <span className={styles.accent}>one commit</span> at a time.
          </h2>

          <p className={styles.para}>
            I'm Yogesh Rajput, a Software Engineer based in Jaipur, India,
            with a B.Tech in Computer Science and Engineering from
            Dronacharya College of Engineering. I have 2+ years of
            hands-on experience building modern, scalable, and
            user-friendly web applications.
          </p>

          <p className={styles.para}>
            Currently working at{" "}
            <strong className={styles.highlight}>eCare Softech</strong>,
            where I develop and maintain production-ready applications
            using React.js, Next.js, Node.js, and MySQL. My work involves
            developing reusable components, integrating REST APIs,
            implementing authentication, and optimizing application
            performance for 1,000+ users.
          </p>

          <p className={styles.para}>
            I enjoy solving complex technical problems, writing clean
            and maintainable code, learning new technologies, and
            transforming ideas into practical digital solutions.
            I'm always interested in challenging projects and
            opportunities to grow as a Full-Stack Developer.
          </p>

          {/* Expertise */}
          <div className={styles.pillars}>
            {pillars.map((p) => (
              <div key={p.title} className={styles.pillar}>
                <span className={styles.pillarIcon}>{p.icon}</span>
                <div>
                  <div className={styles.pillarTitle}>{p.title}</div>
                  <div className={styles.pillarDesc}>{p.desc}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Stats + Code Visual */}
        <div className={styles.right}>
          <div className={styles.statsGrid}>
            {stats.map((s) => (
              <div key={s.label} className={styles.statCard}>
                <div className={styles.statValue}>{s.value}</div>
                <div className={styles.statLabel}>{s.label}</div>
              </div>
            ))}
          </div>

          <div className={styles.codeBlock}>
            <div className={styles.codeHeader}>
              <span
                className={styles.dot}
                style={{ background: "#f78166" }}
              />
              <span
                className={styles.dot}
                style={{ background: "#e3b341" }}
              />
              <span
                className={styles.dot}
                style={{ background: "#3fb950" }}
              />
              <span className={styles.codeFile}>yogesh.config.js</span>
            </div>

            <pre className={styles.code}>
{`const yogesh = {
  role: "Full-Stack Developer",
  location: "Jaipur, India",

  experience: "2+ Years",

  frontend: [
    "React.js",
    "Next.js",
    "TypeScript",
    "Tailwind CSS"
  ],

  backend: [
    "Node.js",
    "Express.js",
    "REST APIs"
  ],

  database: [
    "MySQL",
    "MongoDB"
  ],

  education: "B.Tech CSE",

  open_to: "Full-Time Opportunities",

  email: "rajputyash072@gmail.com"
};`}
            </pre>
          </div>
        </div>
      </div>
    </section>
  );
}
