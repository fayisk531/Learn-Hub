
import Nav from "../../components/Navbar";
import Footer from "../../components/Footer";
import Link from "next/link";
import "../../style.css";

export default function CyberSecurityCourse() {
  return (
    <>
      <Nav />

      <section className="react-details">

        <div className="react-course-image">
          <img
            src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/linux/linux-original.svg"
            alt="Cyber Security"
          />
          <h2>Cyber Security</h2>
        </div>

        <div className="react-course-content">
          <h1>Cyber Security Course</h1>

          <p>
            Learn how to protect computers, networks and
            digital information from cyber threats.
            Understand security concepts and develop
            essential skills for a career in cyber security.
          </p>

          <div className="react-info">
            <p>◷ &nbsp; Duration: 5 Months</p>
            <p>♧ &nbsp; Price: ₹45,000</p>
            <p>♟ &nbsp; Instructor: Farhan</p>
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
            Cyber Security focuses on protecting systems,
            networks and data from unauthorized access
            and digital attacks. Learn security fundamentals,
            network protection and ethical security practices.
          </p>
        </div>

        <div>
          <h3>What You'll Learn</h3>

          <ul>
            <li>✓ Cyber Security Fundamentals</li>
            <li>✓ Computer & Network Security</li>
            <li>✓ Linux Fundamentals</li>
            <li>✓ Network Protocols</li>
            <li>✓ Web Application Security</li>
            <li>✓ Ethical Hacking Basics</li>
            <li>✓ Security Best Practices</li>
          </ul>
        </div>

      </section>

      <Footer />
    </>
  );
}
