import '../assets/styles/Contact.css'
import ContactForm from "./ContactForm.tsx";

function Contact(){
    return (
        <div className="contact-container">
            <h1>Contact Information</h1>
            <p>Email: mail@nghi.space</p>
            <div className="contact-links">
                <a href="https://github.com/keira-n">GitHub ↗</a>
                <a href="https://www.linkedin.com/in/gianghi1502/">LinkedIn ↗</a>
            </div>
            <div className="section-divider" />
            <div className="contact-form">
                <h3>I'd love to hear from you!</h3>
                <p>Fill in the form and I'll response ASAP.</p>
                <ContactForm/>
            </div>
        </div>
    )
}

export default Contact