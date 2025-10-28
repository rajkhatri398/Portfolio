import React from 'react';

const Skills = () => {
  const skillCategories = [
    {
      title: "Languages",
      skills: ["Python", "Java", "C", "JavaScript", "Solidity", "SQL"]
    },
    {
      title: "Frameworks & Libraries",
      skills: ["Node.js", "Express", "React", "Vue", "Streamlit", "LangChain"]
    },
    {
      title: "Tools & Platforms",
      skills: ["Git", "GitHub", "VS Code", "AWS (EC2, S3)", "MongoDB", "Selenium"]
    },
    {
      title: "Domains",
      skills: ["Data Structures & Algorithms", "OS", "DBMS", "Computer Networks", "Blockchain", "Web3"]
    }
  ];

  return (
    <section id="skills" className="section">
      <div className="container">
        <h2 className="section-title">Technical Skills</h2>
        <div className="skills-container">
          {skillCategories.map((category, index) => (
            <div key={index} className="skill-category">
              <h3>{category.title}</h3>
              <div className="skill-items">
                {category.skills.map((skill, skillIndex) => (
                  <span key={skillIndex} className="skill-item">{skill}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;