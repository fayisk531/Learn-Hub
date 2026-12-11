
import Nav from "../components/Navbar";
import Footer from "../components/Footer";
import Link from "next/link";
import "../style.css";

export default function About() {
  return (
    <>
      <Nav />

      <section className="about-hero">
        <div className="about-content">
          <span>ABOUT LEARNHUB</span>
          <h1>Empowering Your Future Through Learning</h1>
          <p>
            LearnHub is an online learning platform
            designed to help students develop practical
            skills and build successful careers in technology.
          </p>

          <Link href="/courses" className="about-btn">
            Explore Courses →
          </Link>
        </div>

        <div className="about-image">
          <img
            src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSUG5dTCp3lX-G7eBSeYXNu6OCqdrGCYVHTXaNf_6r0AA&s=10"
          />
        </div>
      </section>

      <section className="about-mission">
        <div className="mission-card">
          <h2>Our Mission</h2>
          <p>
            Our mission is to make quality education
            accessible to everyone. We help learners gain
            practical knowledge through easy and effective
            online courses.
          </p>
        </div>

        <div className="mission-card">
          <h2>Our Vision</h2>
          <p>
            We aim to create a community of skilled
            learners who are confident, creative and ready
            to succeed in the digital world.
          </p>
        </div>
      </section>

      <section className="why-learnhub">
        <h2>Why Choose LearnHub?</h2>

        <div className="why-container">
          <div className="why-card">
            <h3>🎓 Expert Learning</h3>
            <p>Learn important skills with structured courses.</p>
          </div>

          <div className="why-card">
            <h3>💻 Practical Projects</h3>
            <p>Build real-world projects and improve your skills.</p>
          </div>

          <div className="why-card">
            <h3>🚀 Career Growth</h3>
            <p>Prepare yourself for exciting career opportunities.</p>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
