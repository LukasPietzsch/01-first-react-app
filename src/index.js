import {StrictMode} from "react";
import {createRoot} from "react-dom/client";

import "./styles.css";

function App() {
    const data = {
        skill: "Lukas Pietzsch",
        imageSource: "avatar.jpg",
        shortText: "Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam nonumy eirmod tempor invidunt ut labore et dolore magna aliquyam erat, sed diam voluptua. At vero eos et accusam et justo duo dolores et ea rebum. Stet clita kasd gubergren, no sea takimata sanctus est Lorem ipsum dolor sit amet. Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam nonumy eirmod tempor invidunt ut labore et dolore magna aliquyam erat, sed diam voluptua. At vero eos et accusam et justo duo dolores et ea rebum. Stet clita kasd gubergren, no sea takimata sanctus est Lorem ipsum dolor sit amet.",
        skills: [
            { skill: "Rust", color: "orange", level: "advanced" },
            { skill: "Linux", color: "yellow", level: "advanced" },
            { skill: "C# & .NET", color: "#aa88ff", level: "intermediate" },
            { skill: "Git", color: "lightgrey", level: "intermediate" },
            { skill: "Docker", color: "#88aaff", level: "intermediate" },
            { skill: "Python", color: "lightblue", level: "beginner" },
            { skill: "React", color: "#55ffff", level: "beginner" },
        ]
    };

    return (
        <div className="card">
            <Avatar imageSource={data.imageSource} name={data.name}/>
            <div className="data">
                <Intro name={data.skill} shortText={data.shortText}/>
                <SkillList skills={data.skills} />
            </div>
        </div>
    );
}

function Avatar({imageSource, name}) {
    return <img className="avatar" src={imageSource} alt={name}/>;
}

function Intro({name, shortText}) {
    return (<div className="intro">
        <h1>{name}</h1>
        <p>{shortText}</p>
    </div>);
}

function SkillList({skills}) {

    return (
        <div className="skill-list">
            { skills.map((item) => (
                <Skill skill = {item}  />
            ))}
        </div>
    );
}

function Skill({skill}) {
    return (
        <div style={{ background: skill.color }} className="skill">
            <span>{skill.skill}</span>
            <span>
                { skill.level === 'advanced' && '💪'}
                { skill.level === 'intermediate' && '👍'}
                { skill.level === 'beginner' && '🐤'}
            </span>
        </div>
    );
}


const rootElement = document.getElementById("root");
const root = createRoot(rootElement);

root.render(
    <StrictMode>
        <App/>
    </StrictMode>
);
