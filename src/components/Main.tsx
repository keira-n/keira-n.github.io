import {name, age} from './constants.ts';
import GitHubIcon from '@mui/icons-material/GitHub';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import GradientText from '../components/GradientText';
import '../assets/styles/Main.css';

function Main(){
    return(
    <div className="home-container">
        <div className="about-me">
            <div className="content">
                <div className="socials">
                    <a href="https://github.com/keira-n">
                        <GitHubIcon style={{color: "skyblue"}} fontSize={"large"}/></a>
                    <a href="https://www.linkedin.com/in/gianghi1502/">
                        <LinkedInIcon style={{color: "skyblue"}} fontSize={"large"}/></a>
                </div>

                <h1>
                    <GradientText
                        colors={["#2736ff","#3c84ff","#a8d6e5"]}
                        animationSpeed={2}
                        variant="linear"
                        glow={0.4}
                    >
                        {name} - {age}
                    </GradientText>
                </h1>
                <p>Computer Science & Engineering Student</p>

                <div className="introduction">
                    <p>
                        "Hellooo, I'm a computer and machinery enthusiast looking for opportunities
                        to apply my knowledge and skills to create real values. My interested fields are
                        Software Engineering and Development; (A)IoT; Front/Backend Development;
                        and Robotic Software. Other than being well-versed in a many
                        areas, I'm always open to broaden my skillset as needed."
                    </p>
                    <span className="text-right">- Me, the site builder</span>
                </div>
            </div>
        </div>
    </div>
    );
}

export default Main;