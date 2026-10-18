import Test from '../assets/images/thumbnail1.png'
import '../assets/styles/Projects.css'
import {Link} from "react-router-dom";

function Projects(){
    const projects = [
        {
            href: "/projects/project3",
            title:"Project Name",
            thumbnail: Test,
            id: "3",
            desc: "Me do things",
            tags: [
                'Research', 'University', 'Professional', 'Personal', 'Team'
            ]
        },
        {
            href: "/projects/project2",
            title:"Project Name",
            thumbnail: Test,
            id: "2",
            desc: "Me do things",
            tags: [
                'Research', 'University', 'Professional', 'Personal', 'Team'
            ]
        },
        {
            href: "/projects/project",
            title:"Project Name",
            thumbnail: Test,
            id: "1",
            desc: "Me do things",
            tags: [
                'Research', 'University', 'Professional', 'Personal', 'Team'
            ]
        }
    ]
    return(
        <div className={"container"}>
            <h1>Heloooo</h1>
            <div className="container-project">
                {projects.map((project) => (
                    <Link
                        className={`project-card ${project.id}`}
                        key={project.id}
                        to={project.href}
                    >
                        <img src={project.thumbnail} alt={""}></img>
                        <h2>{project.title}</h2>
                        <p>{project.desc}</p>

                        <div className="tag-list">
                            {project.tags.map((tag) => (
                                <span className="tag-item" key={tag}>
                                {tag}
                            </span>
                            ))}
                        </div>
                    </Link>
                ))}
            </div>
        </div>
    );
}

export default Projects;