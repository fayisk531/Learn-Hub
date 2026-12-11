
import Nav from "../../components/Navbar";
import Footer from "../../components/Footer";
import Link from "next/link";
import "../../style.css";

export default function ReactCourse() {
  return (
    <>
      <Nav />

      <section className="react-details">

        <div className="react-course-image">
          <img
            src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg"
            alt="React JS"
          />
          <h2>React JS</h2>
        </div>

        <div className="react-course-content">

          <h1>React JS</h1>

          <p>
            Learn React from scratch and build modern
            web applications with ease.
          </p>

          <div className="react-info">
            <p>◷ &nbsp; Duration: 4 Months</p>
            <p>♧ &nbsp; Price: ₹30,000</p>
            <p>♟ &nbsp; Instructor: Seetha Lakshmi</p>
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
            React is a popular JavaScript library for
            building user interfaces. In this course,
            you will learn components, hooks, state
            management and more.
          </p>
        </div>

        <div>
          <h3>What You'll Learn</h3>

          <ul>
            <li>✓ Components & Props</li>
            <li>✓ useState & useEffect</li>
            <li>✓ React Router</li>
            <li>✓ Build Real Projects</li>
          </ul>
        </div>

      </section>

      <Footer />
    </>
  );
}
