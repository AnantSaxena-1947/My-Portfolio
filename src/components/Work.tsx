import "./styles/Work.css";
import WorkImage from "./WorkImage";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP);

const projectsData = [
  {
    title: "COBOL-GPT",
    category: "Ask a COBOL Codebase Questions",
    tools: "Python, JavaScript, Go, LLMs, Line-Level Citations",
    image: "/images/cobol-gpt.webp",
    link: "https://anantsaxena-1947.github.io/cobol-gpt-demo/"
  },
  {
    title: "PulseCheck",
    category: "Uptime Monitoring with an AI Agent",
    tools: "Python, AWS Lambda, DynamoDB, EventBridge, Bedrock AgentCore, CDK",
    image: "/images/pulsecheck.webp",
    link: "https://anantsaxena-1947.github.io/pulsecheck/"
  },
  {
    title: "DataSentinel",
    category: "AI Agents for Warehouse Data Quality",
    tools: "Python, LangGraph, Go, React, PostgreSQL, Human Approval Before Fixes",
    image: "/images/datasentinel.webp",
    link: "https://anantsaxena-1947.github.io/datasentinel/"
  }
];

const Work = () => {
  useGSAP(() => {
  let translateX: number = 0;

  function setTranslateX() {
    const box = document.getElementsByClassName("work-box");
    const rectLeft = document
      .querySelector(".work-container")!
      .getBoundingClientRect().left;
    const rect = box[0].getBoundingClientRect();
    const parentWidth = box[0].parentElement!.getBoundingClientRect().width;
    let padding: number =
      parseInt(window.getComputedStyle(box[0]).padding) / 2;
    // Zero when every card already fits, so the row doesn't slide right instead.
    translateX = Math.max(
      0,
      rect.width * box.length - (rectLeft + parentWidth) + padding
    );
  }

  setTranslateX();

  let timeline = gsap.timeline({
    scrollTrigger: {
      trigger: ".work-section",
      start: "top top",
      end: `+=${translateX}`, // Use actual scroll width
      scrub: true,
      pin: true,
      id: "work",
    },
  });

  timeline.to(".work-flex", {
    x: -translateX,
    ease: "none",
  });

  // Clean up (optional, good practice)
  return () => {
    timeline.kill();
    ScrollTrigger.getById("work")?.kill();
  };
}, []);
  return (
    <div className="work-section" id="work">
      <div className="work-container section-container">
        <h2>
          My <span>Work</span>
        </h2>
        <div className="work-flex">
          {projectsData.map((project, index) => (
            <div className="work-box" key={index}>
              <div className="work-info">
                <div className="work-title">
                  <h3>0{index + 1}</h3>

                  <div>
                    <h4>{project.title}</h4>
                    <p>{project.category}</p>
                  </div>
                </div>
                <h4>Tools and features</h4>
                <p>{project.tools}</p>
              </div>
              <WorkImage image={project.image} alt={project.title} link={project.link} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Work;
