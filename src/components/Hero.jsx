// components/Hero.jsx

import Image from "next/image";

const Hero = () => {
  return (
    <div className="hero-container">
      <Image src='/images/profile.jpeg' className="profile-img" width={300} height={300} alt="Personal headshot" />
      <div className="hero-text">
        <h1>Hello, I am Ramsha </h1>
        <p>
          I'm a PhD student in Computer Science at the University of New Mexico, working on usable security and privacy. 
          I'm passionate about technology that serves the people who use it, and about making sure their privacy is protected rather than added as an afterthought.
          I currently lead research on mobile health privacy at the{" "}
          <a href="https://beyondefense.org/" target="_blank" rel="noopener noreferrer"><u>BeyondDefense Lab</u></a>, studying how people use everyday healthcare apps and how well those apps protect them.
          </p>
        {/* <div className="social_icons">
            <a
              href="https://github.com/rrmsha"
              aria-label="GitHub"
              target="_blank"
              rel="noopener noreferrer"
            >
              <i className="fa-brands fa-github"></i>
            </a>
            <a
              href="https://www.linkedin.com/in/ramsha-anwar-2b3167218/"
              aria-label="LinkedIn"
              target="_blank"
              rel="noopener noreferrer"
            >
              <i className="fa-brands fa-linkedin"></i>
            </a>
          </div> */}
      </div>
    </div>
  )
}

export default Hero;