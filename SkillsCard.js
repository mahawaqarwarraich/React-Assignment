import React from "react";

function SkillsCard() {
  const skills = ["HTML", "CSS", "JavaScript", "React.js", "Node.js"];

  return (
    <div className="component skills-comp">
      <h2>💡 My Skills</h2>
      <ul>
        {skills.map((skill, index) => (
          <li key={index}>{skill}</li>
        ))}
      </ul>
    </div>
  );
}

export default SkillsCard;
