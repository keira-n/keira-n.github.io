import Main from "./components/Main";
import Timeline from "./components/Timeline";
import Expertises from "./components/Expertises";
import Sidebar from "./components/Sidebar.tsx";
import Projects from "./components/Projects.tsx";
import Contact from "./components/Contact.tsx";

import VerticalAlignTopIcon from '@mui/icons-material/VerticalAlignTop';

import './App.css'
import { currentYear, name } from "./components/constants";
import {Routes, Route, useLocation} from "react-router-dom";
import PixelSnow from './components/PixelSnow';
import {useEffect} from "react";

function Home() {
    return (
        <div className="home-container">
            <section id="top-section">
                <Main />
            </section>

            <div className="section-divider" />

            <section id="timeline-section">
                <Timeline />
            </section>

            <button
                className="back-to-top"
                onClick={() => {
                    document.getElementById("top-section")?.scrollIntoView({
                        behavior: "smooth",
                    });
                }}>
                <VerticalAlignTopIcon/>
            </button>
        </div>

    );
}

function App() {
    const { pathname } = useLocation();

    useEffect(() => {
        window.scrollTo({
            top: 0,
            left: 0,
            behavior: "instant",
        });
    }, [pathname]);

    return (
        <>
            <div className="pixel-snow-background">
                <PixelSnow
                    color="#7ba6fc"
                    variant="snowflake"
                    density={0.5}
                    speed={1}
                    wind={0.25}
                    flakeSize={0.6}
                    pixelSize={3}
                    glow={2}
                    mouseInteraction
                    sway={1.25}
                    twinkle={0.5}
                    accumulate={false}
                    depth={0.6}
                    brightness={1}
                    fade={0.3}
                    opacity={0.65}
                    intro={false}
                    lightMode={false}
                />
            </div>

            <div className="app-content">
                <Sidebar/>

                <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/expertises" element={<Expertises/>} />
                    <Route path="/projects" element={<Projects/>} />
                    <Route path="/contact" element={<Contact/>} />
                </Routes>

                <footer>
                    <div className="footer-tape footer-tape-top">
                        <div className="footer-tape-track">
                            {[0, 1].map((group) => (
                                <div className="footer-tape-group" key={group}>
                                    {Array.from({ length: 8 }, (_, i) => (
                                        <p key={i}>
                                            Copyright (C) {currentYear} {name}. All rights reserved.
                                            <span className="separator">✦</span>
                                        </p>
                                    ))}
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="footer-tape footer-tape-bottom">
                        <div className="footer-tape-track">
                            {[0, 1].map((group) => (
                                <div className="footer-tape-group" key={group}>
                                    {Array.from({ length: 8 }, (_, i) => (
                                        <p key={i}>
                                            Copyright (C) {currentYear} {name}. All rights reserved.
                                            <span className="separator">✦</span>
                                        </p>
                                    ))}
                                </div>
                            ))}
                        </div>
                    </div>
                </footer>
            </div>
        </>
    );
}

export default App;