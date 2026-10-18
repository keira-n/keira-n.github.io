import '../assets/styles/Expertises.css'
import CodeIcon from '@mui/icons-material/Code';
import PrecisionManufacturingIcon from '@mui/icons-material/PrecisionManufacturing';
import RocketLaunchIcon from '@mui/icons-material/RocketLaunch';
import CommentIcon from '@mui/icons-material/Comment';

function Expertises() {
    const expertises = [
        {
            icon: <CodeIcon style={{color: "white"}} fontSize={"large"}/>,
            title: "FullStack Development",
            className: "webdev",
            desc: "I am familiar with the process of building fullstack web applications, " +
                "especially the SDLC process and front+backend development",
            skills: [
                "React", "Flask", "JavaScript",
                "TypeScript", "HTML5", "CSS3", "MongoDB",
                "SQL", "Spring Boot", "Python"
            ]
        },
        {
            icon: <RocketLaunchIcon style={{color: "white"}} fontSize={"large"}/>,
            title: "DevOps & Automation",
            className: "devops",
            desc: "With the completion of the applications, I can help set up DevOps testing, " +
                "system automations, deployment, and CI/CD pipelines",
            skills: [
                "Git", "Azure", "AWS", "Google Cloud", "Ansible", "Snowflake", "Docker", "Pandas"
            ]
        },
        {
            icon: <PrecisionManufacturingIcon style={{color: "white"}} fontSize={"large"}/>,
            title: "IoT & Robotics",
            className: "robot",
            desc: "Alongside application and purely software development, I also have experience " +
                "in AIoT and robotic operations",
            skills: [
                "Arduino", "Raspberry Pi",
                "Universal Robots (ROS2, MoveIt)"
            ]
        },
        {
            icon: <CommentIcon style={{color: "white"}} fontSize={"large"}/>,
            title: "Working Languages",
            className: "language",
            desc: "Languages I can communicating in",
            skills: [
                "Vietnamese (Native)",
                "English (Bilingual)",
                "German (Limited)"
            ]
        }
    ];

    return (
        <div className="container-exp">
            {expertises.map((expertise) => (
                <div
                    className={`expertise-card ${expertise.className}`}
                    key={expertise.className}
                >
                    {expertise.icon}
                    <h2>{expertise.title}</h2>
                    <p>{expertise.desc}</p>

                    <div className="skill-list">
                        {expertise.skills.map((skill) => (
                            <span className="skill-item" key={skill}>
                                {skill}
                            </span>
                        ))}
                    </div>
                </div>
            ))}
        </div>
    );
}

export default Expertises;