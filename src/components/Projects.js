import React from 'react';
import ProjectCard from './ProjectCard';

const Projects = () => {
  const projects = [
    {
      title: "SocialScan – AI-Powered Digital Forensics Tool",
      year: "2025",
      features: [
        "Built OSINT collector for 50+ platforms using Python and Selenium with 92% extraction accuracy",
        "Integrated LLM-driven behavior analysis with 85% prediction confidence using LangChain",
        "Improved Streamlit case dashboard with automated PDF evidence report generation",
        "Directed multi-threading architecture reducing run time by 35%"
      ],
      tech: ["Python", "Selenium", "LangChain", "Streamlit", "Multi-threading"],
      githubLink: "https://github.com/lokendrasinha/SocialScan/tree/main"
    },
    {
      title: "SafeTrail – Blockchain Travel Assistant",
      year: "2025",
      features: [
        "Developed Web3 booking app (Solidity + React) offering token rewards (ETH/USDT)",
        "Implemented Llama2-based itinerary generation for real-time personalized travel recommendations",
        "Enhanced on Base Layer-2, reducing average gas fees by 65%",
        "Planned and secured Solidity smart contracts for decentralized fund management"
      ],
      tech: ["Solidity", "React", "Llama2", "Base L2", "Web3"],
      demoLink: "#",
      githubLink: "https://safetrail-frontend.vercel.app/"
    },
    {
      title: "Examease – Exam Hall Allocation System",
      year: "2024",
      features: [
        "Designed allocation algorithm reducing manual effort by 40% and scheduling errors by 50%",
        "Built admin dashboard with real-time occupancy visualization (Node.js, MongoDB)",
        "Optimized space utilization across concurrent exam sessions",
        "Configured secure JWT authentication for admin access control"
      ],
      tech: ["Node.js", "MongoDB", "JavaScript", "JWT", "Express"],
      githubLink: "https://github.com/rajkhatri398/Examease/tree/main/Examease%20Frontend"
    }
  ];

  return (
    <section id="projects" className="section section-alt">
      <div className="container">
        <h2 className="section-title">Featured Projects</h2>
        <div className="projects-grid">
          {projects.map((project, index) => (
            <ProjectCard key={index} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;