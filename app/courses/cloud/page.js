
import Nav from "../../components/Navbar";
import Footer from "../../components/Footer";
import Link from "next/link";
import "../../style.css";

export default function CloudComputingCourse() {
  return (
    <>
      <Nav />

      <section className="react-details">

        <div className="react-course-image">
          <div style={{ fontSize: "110px" }}>
          ☁️
          </div>
          <h2>Cloud Computing</h2>
        </div>

        <div className="react-course-content">
          <h1>Cloud Computing Course</h1>

          <p>
            Learn how cloud platforms work and how to deploy,
            manage and scale applications online. Get practical
            knowledge of cloud services and infrastructure.
          </p>

          <div className="react-info">
            <p>◷ &nbsp; Duration: 5 Months</p>
            <p>♧ &nbsp; Price: ₹40,000</p>
            <p>♟ &nbsp; Instructor: Ranjith</p>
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
            Cloud Computing provides online access to computing
            resources such as servers, storage and databases.
            In this course, learn cloud fundamentals, deployment
            methods and popular cloud platforms through practical
            examples.
          </p>
        </div>

        <div>
          <h3>What You'll Learn</h3>

          <ul>
            <li>✓ Cloud Computing Fundamentals</li>
            <li>✓ Cloud Service Models (IaaS, PaaS, SaaS)</li>
            <li>✓ AWS Fundamentals</li>
            <li>✓ Cloud Storage & Databases</li>
            <li>✓ Virtual Machines</li>
            <li>✓ Cloud Deployment</li>
            <li>✓ Cloud Security Basics</li>
            <li>✓ Build and Deploy Cloud Projects</li>
          </ul>
        </div>

      </section>

      <Footer />
    </>
  );
}
