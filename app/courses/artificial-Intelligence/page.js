
import Nav from "../../components/Navbar";
import Footer from "../../components/Footer";
import Link from "next/link";
import "../../style.css";

export default function AICourse() {
  return (
    <>
      <Nav />

      <section className="react-details">

        <div className="react-course-image">
          <img
            src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg"
            alt="Artificial Intelligence"
          />
          <h2>Artificial Intelligence</h2>
        </div>

        <div className="react-course-content">
          <h1>Artificial Intelligence Course</h1>

          <p>
            Discover the world of Artificial Intelligence.
            Learn how intelligent systems work and explore
            AI tools, machine learning and real-world
            applications.
          </p>

          <div className="react-info">
            <p>◷ &nbsp; Duration: 4 Months</p>
            <p>♧ &nbsp; Price: ₹30,000</p>
            <p>♟ &nbsp; Instructor: David</p>
            <p>🎓 &nbsp; Level: Beginner to Advanced</p>
          </div>

          <Link href="/register" className="enroll-btn">
            Enroll Now →
          </Link>
        </div>

      </section>

      <section className="react-overview">

        <div>
          <h3>Course Overview</h3>
          <p>
            Artificial Intelligence is a technology that
            enables computers to perform tasks that normally
            require human intelligence. Learn AI concepts,
            intelligent systems and practical applications
            through hands-on projects.
          </p>
        </div>

        <div>
          <h3>What You'll Learn</h3>

          <ul>
            <li>✓ AI Fundamentals</li>
            <li>✓ Introduction to Machine Learning</li>
            <li>✓ Python for AI</li>
            <li>✓ Neural Networks Basics</li>
            <li>✓ Natural Language Processing</li>
            <li>✓ Generative AI Fundamentals</li>
            <li>✓ Build AI Projects</li>
          </ul>
        </div>

      </section>

      <Footer />
    </>
  );
}
