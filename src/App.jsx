import './App.css'

function App() {
  const handleContactSubmit = (event) => {
    event.preventDefault()
    window.location.href = '#home'
  }
  return (
    <main className="portfolio-site">
      <header className="site-header">
        <nav className="navbar">
          <a href="#home" className="logo">HA</a>

          <div className="nav-links">
            <a href="#home">Home</a>
            <a href="#about">About Me</a>
            <a href="#projects">Projects</a>
            <a href="#education">Education</a>
            <a href="#services">Services</a>
            <a href="#contact">Contact Me</a>
          </div>
        </nav>
      </header>

      <section id="home" className="home-section">
        <div className="home-content">
          <p className="intro-text">Hello welcome to my portfolio</p>

          <h1>I'm Hesham Aryan</h1>

          <p className="home-description">
            I am a Web Application Development student learning how to create
            modern and responsive websites using React JavaScript HTML and CSS
          </p>

          <p className="mission-statement">
            My goal is to keep improving my programming skills and build useful
            web applications that are simple clean and easy to use
          </p>

          <a href="#about" className="primary-button">More About Me</a>
        </div>
      </section>
      <section id="about" className="about-section">
        <div className="about-image">
          <div className="profile-placeholder">HA</div>
        </div>

        <div className="about-content">
          <h2>About Me</h2>

          <p>
            My name is Hesham Aryan. I am a student in the Web Application
            Development program and I am currently learning React JavaScript HTML
            and CSS.
          </p>

          <p>
            I enjoy learning how websites are built and I am working on improving
            my skills in front end development problem solving and creating clean
            user friendly web pages.
          </p>

          <a href="#" className="secondary-button">Resume Coming Soon</a>
        </div>
      </section>
      <section id="projects" className="projects-section">
        <h2>Projects</h2>
        <p className="section-intro">Some projects I have worked on while learning web development</p>

        <div className="project-cards">
          <div className="project-card">
            <div className="project-image">HTML</div>
            <h3>HTML Website Project</h3>
            <p>I created a basic multi-page website using HTML and CSS with linked pages and simple navigation.</p>
          </div>

          <div className="project-card">
            <div className="project-image">CSS</div>
            <h3>Responsive Layout Project</h3>
            <p>I practiced building a clean webpage layout that works better on different screen sizes.</p>
          </div>

          <div className="project-card">
            <div className="project-image">JS</div>
            <h3>JavaScript Practice Project</h3>
            <p>I worked on simple JavaScript examples to understand variables functions and user interaction.</p>
          </div>
        </div>
      </section>
      <section id="education" className="education-section">
        <h2>Education</h2>

        <div className="education-card">
          <h3>Centennial College</h3>

          <p>
            Web Application Development Program
          </p>

          <p>
            2024 - Present
          </p>

          <p>
            Learning web development technologies including HTML, CSS,
            JavaScript, React, Node.js and database concepts.
          </p>
        </div>
      </section>
      <section id="services" className="services-section">
        <h2>Services</h2>

        <div className="services-grid">
          <div className="service-card">
            <h3>Web Development</h3>
            <p>
              Building responsive and user friendly websites using modern web
              technologies.
            </p>
          </div>

          <div className="service-card">
            <h3>Front-End Development</h3>
            <p>
              Creating clean interfaces with HTML CSS JavaScript and React.
            </p>
          </div>

          <div className="service-card">
            <h3>Programming Support</h3>
            <p>
              Assisting with programming concepts problem solving and debugging.
            </p>
          </div>
        </div>
      </section>
      <section id="contact" className="contact-section">
        <h2>Contact Me</h2>

        <div className="contact-container">
          <div className="contact-info">
            <h3>Contact Information</h3>

            <p>Email: aryan.hesham1@gmail.com</p>
            <p>Phone: (647) 819-5622</p>
            <p>Location: Toronto, Ontario</p>
          </div>

          <form className="contact-form" onSubmit={handleContactSubmit}>
            <input type="text" placeholder="First Name" />
            <input type="text" placeholder="Last Name" />
            <input type="email" placeholder="Email Address" />
            <input type="text" placeholder="Contact Number" />

            <textarea
              rows="5"
              placeholder="Enter your message"
            ></textarea>

            <button type="submit">
              Send Message
            </button>
          </form>
        </div>
      </section>
    </main>
  )
}

export default App