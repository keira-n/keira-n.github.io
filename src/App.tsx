import Main from "./components/Main";
import Timeline from "./components/Timeline";
import Expertises from "./components/Expertises";
import Sidebar from "./components/Sidebar.tsx";
import Projects from "./components/Projects.tsx";
import Contact from "./components/Contact.tsx";

import VerticalAlignTopIcon from '@mui/icons-material/VerticalAlignTop';

import './App.css'
import { currentYear, name } from "./components/constants";
import { Routes, Route} from "react-router-dom";
import { Snowfall } from '@namnguyenthanhwork/react-snowfall-effect';

function Home() {
    return (
        <div className="home-container">
            <section id="top-section">
                <Main />
            </section>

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
    return (
        <>
            <div className="snow-top">
                <Snowfall
                    snowflakeCount={20}
                    opacity={{min: 0.3, max: 0.7}}
                    snowflakeShape={'star'}
                    fps={30}
                    bounce={false}
                    colors={['#ffffff', '#84b2ff']}
                    followMouse={true}
                    wind={{ min: -0.8, max: 0.8 }}
                    fadeEdges={true}/>
            </div>
            <Sidebar/>
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/expertises" element={<Expertises/>} />
                <Route path="/projects" element={<Projects/>} />
                <Route path="/contact" element={<Contact/>} />
            </Routes>

            <footer>
                © {currentYear} {name}. All rights reserved.
            </footer>
        </>
    );
}

export default App;