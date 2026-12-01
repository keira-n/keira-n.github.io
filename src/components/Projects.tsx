
import Test from '../assets/images/thumbnail1.png';
import '../assets/styles/Projects.css';
import { useState } from 'react';

interface Project {
    href?: string;
    sourceCode?: string;
    title: string;
    thumbnail: string;
    id: string;
    desc: string;
    date: string;
    tags: string[];
}

interface Research {
    report: string;
    title: string;
    thumbnail: string;
    id: string;
    desc: string[];
    duration: string;
    tags: string[];
}

const listProjects: Project[] = [
    {
        href: '',
        sourceCode: 'https://github.com/keira-n/staff-management-system',
        title: 'Full-Stack Staff Management Web Application',
        thumbnail: Test,
        id: '3',
        desc: 'A web application for managing staff across an organisation with a multi-tenant database.',
        date: 'Oct 2026 – Present',
        tags: [
            'React', 'TypeScript', 'Node.js', 'MongoDB',
            'Java', 'HTML', 'CSS'
        ]
    },
    {
        href: '',
        sourceCode: 'https://github.com/keira-n/blockcheese',
        title: 'BlockCheese - Blockchain-based Tracking System',
        thumbnail: Test,
        id: '2',
        desc: 'A supply chain tracking system for cheese using blockchain to provide transparency and authenticity.',
        date: 'Sep 2026 – Present',
        tags: [
            'Solidity', 'Ethereum', 'SQLite', 'React',
            'TypeScript', 'HTML', 'CSS'
        ]
    },
];

const listResearch: Research[] = [
    {
        report: 'https://drive.google.com/file/d/1Z-zAWH4fdB_Y4NzaMucZaztYfTZRI7XU/view?usp=sharing',
        title: 'Respiratory Anomaly Detection using Coughing Audio',
        thumbnail: Test,
        id: '1',
        desc: [
            'An AIoT project integrating machine learning in medical applications with a portable, self-built prototype.',
            'Candidate of the 2025 Eureka Award for Student Researchers, alongside two teammates.'
        ],
        duration: 'Duration: 4 months',
        tags: [
            'Arduino', 'Machine Learning', 'IoT', 'Research', 'Team-based'
        ]
    }
];

function Projects() {
    const [projects, setProjects] = useState<Project[]>(listProjects);
    const [isLatestFirst, setIsLatestFirst] = useState<boolean>(true);

    const toggleSortOrder = () => {
        const sorted = [...projects].sort((a, b) => {
            const idA = parseInt(a.id, 10);
            const idB = parseInt(b.id, 10);

            return isLatestFirst ? idA - idB : idB - idA;
        });

        setProjects(sorted);
        setIsLatestFirst(!isLatestFirst);
    };

    return (
        <div className="container-project-h">
            <h1>Projects</h1>

            <div className="sort-projects">
                <h2>Showing: {isLatestFirst ? 'Most recent' : 'Oldest'}</h2>
                <button
                    onClick={toggleSortOrder}
                    className="sort-button"
                >
                    Sort
                </button>
            </div>

            <div className="container-project">
                {projects.map((project) => (
                    <a
                        href={project.href}
                        className="project-card"
                        target="_blank"
                        rel="noopener noreferrer"
                    >
                        <img src={project.thumbnail} alt="" />

                        <h2>{project.title}</h2>
                        <span className="project-date">{project.date}</span>
                        <p>{project.desc}</p>

                        <div className="tag-list">
                            {project.tags.map((tag) => (
                                <span className="tag-item" key={tag}>
                        {tag}
                    </span>
                            ))}
                        </div>

                        <div className="project-links">
                            {project.sourceCode && (
                                <a
                                    href={project.sourceCode}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    onClick={(event) => event.stopPropagation()}
                                >
                                    Source Code
                                </a>
                            )}
                        </div>
                    </a>
                ))}
            </div>
            
            <h1 className="research-heading">Academic Research</h1>

            <div className="container-project">
                {listResearch.map((research) => (
                    <div
                        className={`project-card research-card ${research.id}`}
                        key={research.id}
                    >
                        <img src={research.thumbnail} alt="" />

                        <h2>{research.title}</h2>
                        <span className="project-date">
                            {research.duration}
                        </span>

                        {research.desc.map((description, index) => (
                            <p key={index}>{description}</p>
                        ))}

                        <div className="tag-list">
                            {research.tags.map((tag) => (
                                <span className="tag-item" key={tag}>
                                    {tag}
                                </span>
                            ))}
                        </div>

                        <div className="project-links">
                            <a
                                href={research.report}
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                View Report
                            </a>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default Projects;
