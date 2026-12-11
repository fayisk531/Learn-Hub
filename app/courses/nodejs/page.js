
import Nav from "../../components/Navbar";
import Footer from "../../components/Footer";
import Link from "next/link";
import "../../style.css";

export default function NodeJSCourse() {
  return (
    <>
      <Nav />

      <section className="react-details">

        <div className="react-course-image">
          <img
            src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg"
            alt="Node.js"
          />
          <h2>Node.js</h2>
        </div>

        <div className="react-course-content">
          <h1>Node.js Development</h1>

          <p>
            Learn server-side JavaScript development using
            Node.js. Build fast, scalable backend applications
            and connect them with databases and APIs.
          </p>

          <div className="react-info">
            <p>◷ &nbsp; Duration: 4 Months</p>
            <p>♧ &nbsp; Price: ₹30,000</p>
            <p>♟ &nbsp; Instructor: Emil</p>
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
            Node.js is a JavaScript runtime environment
            used for backend development. In this course,
            you will learn how to create APIs, handle server
            requests and connect databases to build
            real-world web applications.
          </p>
        </div>

        <div>
          <h3>What You'll Learn</h3>

          <ul>
            <li>✓ Node.js Fundamentals</li>
            <li>✓ Modules & NPM</li>
            <li>✓ Express.js Framework</li>
            <li>✓ REST API Development</li>
            <li>✓ MongoDB Database</li>
            <li>✓ Authentication & Security</li>
            <li>✓ Build Backend Projects</li>
          </ul>
        </div>

      </section>

      <Footer />
    </>
  );
}
