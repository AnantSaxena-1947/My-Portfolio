import {
  ComponentType,
  lazy,
  Suspense,
  useEffect,
  useRef,
  useState,
} from "react";

import {
  SiGo,
  SiPython,
  SiCplusplus,
  SiTypescript,
  SiKotlin,
  SiLangchain,
  SiTerraform,
  SiDocker,
  SiJenkins,
  SiApachekafka,
  SiGit,
  SiKubernetes,
  SiGithubactions,
  SiPostgresql,
  SiMysql,
  SiMongodb,
  SiRedis,
  SiPrometheus,
  SiGrafana,
  SiOpentelemetry,
  SiReact,
  SiNextdotjs,
  SiNodedotjs,
  SiExpress,
  SiSpringboot,
  SiFlask,
  SiJavascript,
} from "react-icons/si";

import { FaJava, FaBrain, FaRobot, FaAws } from "react-icons/fa";
import { TbDatabaseSearch, TbLogs } from "react-icons/tb";

import "./styles/TechStack.css";

const skillColors: Record<string, string> = {
  // Languages
  "Go": "#00ADD8",
  "Python": "#3776AB",
  "Java": "#007396",
  "C/C++": "#00599C",
  "TypeScript": "#3178C6",
  "Kotlin": "#7F52FF",
  "JavaScript": "#F7DF1E",

  // AI/LLM
  "LangChain": "#1C3C3C",
  "RAG": "#FF6B6B",
  "Vector Databases": "#00a2ff",
  "AI Agents": "#8A2BE2",

  // AWS
  "AWS": "#FF9900",
  "Lambda": "#FF9900",
  "DynamoDB": "#4053D6",
  "S3": "#569A31",
  "ECS": "#FF9900",
  "RDS": "#527FFF",
  "SQS": "#FF4F8B",
  "SNS": "#FF4F8B",
  "EventBridge": "#FF9900",
  "CloudWatch": "#00A2FF",
  "API Gateway": "#A166FF",
  "AWS CodePipeline": "#FF9900",

  // Infra & CI/CD
  "Terraform": "#7B42BC",
  "Docker": "#2496ED",
  "Kubernetes": "#326CE5",
  "Jenkins": "#D24939",
  "Kafka": "#231F20",
  "Git": "#F05032",
  "GitHub Actions": "#2088FF",

  // Databases
  "PostgreSQL": "#4169E1",
  "MySQL": "#4479A1",
  "MongoDB": "#47A248",
  "DocumentDB": "#47A248",
  "Redis": "#DC382D",

  // Observability
  "Prometheus": "#E6522C",
  "Grafana": "#F46800",
  "OpenTelemetry": "#00A2FF",
  "Zap Structured Logging": "#00a2ff",

  // Frameworks
  "React.js": "#61DAFB",
  "Next.js": "#555555",
  "Node.js": "#339933",
  "Express": "#333333",
  "Gin": "#00ADD8",
  "Spring Boot": "#6DB33F",
  "Flask": "#4B4B4B",
};

// Skill Grid Categories
const categories = [
  {
    title: "Languages",
    skills: [
      { name: "Go", icon: SiGo },
      { name: "Python", icon: SiPython },
      { name: "Java", icon: FaJava },
      { name: "C/C++", icon: SiCplusplus },
      { name: "TypeScript", icon: SiTypescript },
      { name: "Kotlin", icon: SiKotlin },
      { name: "JavaScript", icon: SiJavascript },
    ],
  },
  {
    title: "AI/LLM",
    skills: [
      { name: "LangChain", icon: SiLangchain },
      { name: "RAG", icon: FaBrain },
      { name: "Vector Databases", icon: TbDatabaseSearch },
      { name: "AI Agents", icon: FaRobot },
    ],
  },
  {
    title: "AWS Services",
    skills: [
      { name: "AWS", icon: FaAws },
      { name: "Lambda", icon: FaAws },
      { name: "DynamoDB", icon: FaAws },
      { name: "S3", icon: FaAws },
      { name: "ECS", icon: FaAws },
      { name: "RDS", icon: FaAws },
      { name: "SQS", icon: FaAws },
      { name: "SNS", icon: FaAws },
      { name: "EventBridge", icon: FaAws },
      { name: "CloudWatch", icon: FaAws },
      { name: "API Gateway", icon: FaAws },
    ],
  },
  {
    title: "Infra & CI/CD",
    skills: [
      { name: "Terraform", icon: SiTerraform },
      { name: "Docker", icon: SiDocker },
      { name: "Kubernetes", icon: SiKubernetes },
      { name: "Jenkins", icon: SiJenkins },
      { name: "Kafka", icon: SiApachekafka },
      { name: "Git", icon: SiGit },
      { name: "GitHub Actions", icon: SiGithubactions },
      { name: "AWS CodePipeline", icon: FaAws },
    ],
  },
  {
    title: "Databases",
    skills: [
      { name: "PostgreSQL", icon: SiPostgresql },
      { name: "MySQL", icon: SiMysql },
      { name: "MongoDB", icon: SiMongodb },
      { name: "DocumentDB", icon: SiMongodb },
      { name: "Redis", icon: SiRedis },
    ],
  },
  {
    title: "Observability & Testing",
    skills: [
      { name: "Prometheus", icon: SiPrometheus },
      { name: "Grafana", icon: SiGrafana },
      { name: "OpenTelemetry", icon: SiOpentelemetry },
      { name: "Zap Structured Logging", icon: TbLogs },
    ],
  },
  {
    title: "Frameworks & Libraries",
    skills: [
      { name: "React.js", icon: SiReact },
      { name: "Next.js", icon: SiNextdotjs },
      { name: "Node.js", icon: SiNodedotjs },
      { name: "Express", icon: SiExpress },
      { name: "Gin", icon: SiGo },
      { name: "Spring Boot", icon: SiSpringboot },
      { name: "Flask", icon: SiFlask },
    ],
  },
];

// The 3D balls pull in a physics engine, so they are a separate download.
// If it fails, show the page without them.
const TechBalls = lazy<ComponentType<{ isActive: boolean }>>(() =>
  import("./TechBalls").catch(() => ({ default: () => null }))
);

const TechStack = () => {
  const [isDesktop, setIsDesktop] = useState(window.innerWidth > 1024);
  const [loadBalls, setLoadBalls] = useState(false);
  const [isActive, setIsActive] = useState(false);
  const canvasRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleResize = () => {
      setIsDesktop(window.innerWidth > 1024);
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Download the balls once the visitor reaches Career, and animate them only
  // while Work (so they have gathered in time) or the canvas is on screen.
  useEffect(() => {
    if (!isDesktop) return;
    const career = document.querySelector(".career-section");
    const work = document.querySelector(".work-section");
    const visible = new Set<Element>();
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) visible.add(entry.target);
        else visible.delete(entry.target);
      });
      if (visible.size > 0) setLoadBalls(true);
      setIsActive([...visible].some((el) => el !== career));
    });
    [career, work, canvasRef.current].forEach((el) => el && observer.observe(el));
    return () => observer.disconnect();
  }, [isDesktop]);

  return (
    <div className="techstack">
      <h2>My Techstack</h2>

      {isDesktop && (
        <div className="tech-canvas-container" ref={canvasRef}>
          {loadBalls && (
            <Suspense fallback={null}>
              <TechBalls isActive={isActive} />
            </Suspense>
          )}
        </div>
      )}

      {/* Categorized Interactive Skills Grid */}
      <div className="skill-grid-section">
        <h3>All Skills & Technologies</h3>
        {categories.map((category, idx) => (
          <div className="skill-category" key={idx}>
            <div className="skill-category-header">
              <div className="skill-category-dot" />
              <h4>{category.title}</h4>
            </div>
            <div className="skill-pills">
              {category.skills.map((skill, sIdx) => {
                const Icon = skill.icon;
                return (
                  <div
                    className="skill-pill"
                    key={sIdx}
                    onMouseMove={(e) => {
                      const rect = e.currentTarget.getBoundingClientRect();
                      const x = e.clientX - rect.left;
                      const y = e.clientY - rect.top;
                      e.currentTarget.style.setProperty("--pill-x", `${x}px`);
                      e.currentTarget.style.setProperty("--pill-y", `${y}px`);
                    }}
                  >
                    <div
                      className="skill-pill-icon"
                      style={{
                        background: skillColors[skill.name] || "rgba(255, 255, 255, 0.1)",
                      }}
                    >
                      <Icon size={12} />
                    </div>
                    <span className="skill-pill-name">{skill.name}</span>
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TechStack;
