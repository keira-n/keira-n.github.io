import '../assets/styles/Timeline.css'

function Timeline(){
    const timelineItems = [
        {
            date: "2023 - 2027 (Expected Graduation)",
            title: "Bachelor's Degree",
            subtitle: "@Vietnamese-German University",
            desc: "Computer Science & Engineering (CSE) Major"
        },
        {
            date: "Summer 2026",
            title: "Exchange Semester",
            subtitle: "@Frankfurt University of Applied Sciences",
            desc: "Double Degree in Computer Science"
        },
        {
            date: "2026 - Current",
            title: "Teaching Assistant - 61CSE213: Software Engineering",
            subtitle: "@Vietnamese-German University",
            desc: "Part-time"
        },
    ]

    return(
        <section className="timeline-section">
            <div className="timeline-heading">
                <span className="timeline-eyebrow">MY JOURNEY</span>
                <h2>Timeline</h2>
                <p>Experience - Education - Milestone</p>
            </div>

            <div className="timeline">
                {timelineItems.map((item) => (
                    <article className="timeline-item" key={item.title}>
                        <div className="timeline-marker">
                        </div>

                        <div className="timeline-card">
                            <span className="timeline-date">
                                {item.date}
                            </span>

                            <h3>{item.title}</h3>
                            <h4>{item.subtitle}</h4>
                            <p>{item.desc}</p>
                        </div>
                    </article>
                ))}
            </div>
        </section>
    );
}

export default Timeline;