import '../assets/styles/Contact.css'
import ContactForm from "./ContactForm.tsx";

function Contact(){
    return (
        <div className="contact-container">
            <h1>Best ways to contact me</h1>

            <p>Email: mail@nghi.space</p>
            <div className="contact-links">
                <a href="https://github.com/keira-n">GitHub ↗</a>
                <a href="https://www.linkedin.com/in/gianghi1502/">LinkedIn ↗</a>
            </div>
            <div className="contact-form">
                <h3>I'd love to hear from you! Leave a message.</h3>
                <ContactForm/>
            </div>
        </div>
    )
}

export default Contact