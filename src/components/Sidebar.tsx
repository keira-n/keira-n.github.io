import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {currentYear, name} from "./constants.ts";
import '../assets/styles/Sidebar.css'
import KeyboardBackspaceIcon from '@mui/icons-material/KeyboardBackspace';

function Sidebar() {
    const [isOpen, setIsOpen] = useState(false);
    const navigate = useNavigate();

    const scrollToSection = (sectionId: string) => {
        setIsOpen(false);

        if (window.location.pathname !== "/") {
            navigate("/", { state: { scrollTo: sectionId } });
            return;
        }

        document.getElementById(sectionId)?.scrollIntoView({
            behavior: "smooth",
        });
    };

    return (
        <>
            <button
                className={`sidebar-toggle ${isOpen ? "open" : ""}`}
                onClick={() => setIsOpen(!isOpen)}
                aria-label={isOpen ? "Close sidebar" : "Open sidebar"}
                aria-expanded={isOpen}
            >
                {isOpen ? <KeyboardBackspaceIcon/> : "☰"}
            </button>

            <aside className={`sidebar ${isOpen ? "sidebar-open" : ""}`}>
                <div className="sidebar-logo">NAVIGATE</div>

                <nav className="sidebar-nav">
                    <button onClick={() => scrollToSection("top-section")}>
                        Home
                    </button>

                    <button onClick={() => scrollToSection("timeline-section")}>
                        Timeline
                    </button>

                    <button
                        onClick={() => {
                            setIsOpen(false);
                            navigate("/expertises");
                        }}
                    >
                        Expertises
                    </button>

                    <button
                        onClick={() => {
                            setIsOpen(false);
                            navigate("/projects");
                        }}
                    >
                        Projects
                    </button>

                    <button
                        onClick={() => {
                            setIsOpen(false);
                            navigate("/contact");
                        }}
                    >
                        Contact
                    </button>
                </nav>

                <div className="sidebar-footer"> © {currentYear} {name}. All rights reserved.</div>
            </aside>
        </>
    );
}

export default Sidebar;