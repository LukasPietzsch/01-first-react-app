import {StrictMode} from "react";
import {createRoot} from "react-dom/client";

import "./styles.css";

function App() {
    const data = {
        name: "Lukas Pietzsch",
        imageSource: "avatar.jpg",
        shortText: "Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam nonumy eirmod tempor invidunt ut labore et dolore magna aliquyam erat, sed diam voluptua. At vero eos et accusam et justo duo dolores et ea rebum. Stet clita kasd gubergren, no sea takimata sanctus est Lorem ipsum dolor sit amet. Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam nonumy eirmod tempor invidunt ut labore et dolore magna aliquyam erat, sed diam voluptua. At vero eos et accusam et justo duo dolores et ea rebum. Stet clita kasd gubergren, no sea takimata sanctus est Lorem ipsum dolor sit amet.",
        skills: [
            { name: "Rust", color: "orange", emoji: "🦀" },
            { name: "Linux", color: "yellow", emoji: "🐧" },
            { name: "C# & .NET", color: "#aa88ff", emoji: "🫂" },
            { name: "Git", color: "lightgrey", emoji: "⚙️" },
            { name: "Python", color: "lightblue", emoji: "🐍" },
            { name: "Docker", color: "#88aaff", emoji: "⚓" },
        ]
    };

    return (
        <div className="card">
            <Avatar imageSource={data.imageSource} name={data.name}/>
            <div className="data">
                <Intro name={data.name} shortText={data.shortText}/>
                <SkillList skills={data.skills} />
            </div>
        </div>
    );
}

function Avatar(props) {
    return <img className="avatar" src={props.imageSource} alt={props.name}/>;
}

function Intro(props) {
    return (<div className="intro">
        <h1>{props.name}</h1>
        <p>{props.shortText}</p>
    </div>);
}

function SkillList(props) {
    const skills = props.skills;
    // let item = skills[0];

    return (
        <div className="skill-list">
            { skills.map((item) => (
                <Skill name = {item.name} color={item.color} emoji = {item.emoji}  />
            ))}
        </div>
    );
}

function Skill(props) {
    return (
        <div style={{ background: props.color }} className="skill">
            {props.name} {props.emoji}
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
