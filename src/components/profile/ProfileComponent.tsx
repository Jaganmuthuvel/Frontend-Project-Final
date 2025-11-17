import "./ProfileComponent.css"


const ProfileComponent = () => {
    return (
        <>
            <div className="about-container">
                <h1 className="about-title">Profile</h1>

                <div className="about-grid">
                    <div className="about-photo">
                        <img style={{width:""}} src="" alt="" />
                    </div>

                    <div className="about-content">
                        <h2 className="role-title">Full Stack Developer</h2>
                        <p>
                            I’m a Full Stack Developer passionate about building modern web
                            applications that are dynamic, responsive, and user-friendly. I
                            focus on creating clean, efficient, and scalable code to solve
                            real-world problems.
                        </p>

                        <p>
                            I’ve developed multiple end-to-end projects, including e-commerce
                            platforms and responsive landing pages. I continuously improve my
                            skills by contributing to GitHub and learning emerging technologies.
                        </p>

                        <hr />

                        <p>
                            I’m actively looking for{" "}
                            <span className="highlight">Full-Time or Internship</span>{" "}
                            opportunities as a Full Stack Developer. Open to remote work,
                            relocation, and collaborations that make an impact.
                        </p>
                    </div>
                </div>

                <div className="skills-section">
                    <h2>Key Skills & Tools</h2>

                    <div className="skills-grid">
                        {[
                            "React.js",
                            "Node.js",
                            "Express.js",
                            "MongoDB",
                            "Tailwind CSS",
                            "Bootstrap",
                            "JavaScript (ES6+)",
                            "TypeScript",
                            "Git & GitHub",
                            "Postman",
                            "Vercel / Render",
                            "Firebase Hosting",
                            "Next.js (Learning)",
                            "AWS / Docker (Basics)",
                        ].map((skill, index) => (
                            <div className="skill-card" key={index}>
                                {skill}
                            </div>
                        ))}
                    </div>
                </div>

                {/* <div className="cta-section">
                    <h3>Let’s Build Something Great Together!</h3>
                    <a href="/contact" className="contact-btn">
                        Contact Me →
                    </a>
                </div> */}
            </div>

        </>
    )
}

export default ProfileComponent