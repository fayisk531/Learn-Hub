
import Nav from "../../components/Navbar";
import Footer from "../../components/Footer";
import Link from "next/link";
import "../../style.css";

export default function JavaCourse() {
  return (
    <>
      <Nav />

      <section className="react-details">

        <div className="react-course-image">
          <img
            src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg"
            alt="Java"
          />
          <h2>Java Development</h2>
        </div>

        <div className="react-course-content">
          <h1>Java Development Course</h1>

          <p>
            Learn Java programming from basics to advanced.
            Develop strong programming skills and build
            powerful applications using Java.
          </p>

          <div className="react-info">
            <p>◷ &nbsp; Duration: 4 Months</p>
            <p>♧ &nbsp; Price: ₹25,000</p>
            <p>♟ &nbsp; Instructor: Varna Mohandhas</p>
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
            Java is one of the most popular programming
            languages used for software development,
            web applications and enterprise applications.
            This course helps you understand Java
            programming step by step.
          </p>
        </div>

        <div>
          <h3>What You'll Learn</h3>

          <ul>
            <li>✓ Java Fundamentals</li>
            <li>✓ Variables & Data Types</li>
            <li>✓ Object Oriented Programming</li>
            <li>✓ Classes & Objects</li>
            <li>✓ Exception Handling</li>
            <li>✓ Collections Framework</li>
            <li>✓ Build Java Projects</li>
          </ul>
        </div>

      </section>

      <Footer />
    </>
  );
}
