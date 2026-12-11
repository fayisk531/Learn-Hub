
import Nav from "../../components/Navbar";
import Footer from "../../components/Footer";
import Link from "next/link";
import "../../style.css";

export default function PythonCourse() {
  return (
    <>
      <Nav />

      <section className="react-details">

        {/* Course Image */}

        <div className="react-course-image">
          <img
            src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg"
            alt="Python"
          />

          <h2>Python Full Stack</h2>
        </div>

        {/* Course Content */}

        <div className="react-course-content">

          <h1>Python Full Stack</h1>

          <p>
            Learn Python programming and full stack web development
            from scratch. Build modern websites and real-world
            applications with ease.
          </p>

          <div className="react-info">
            <p>◷ &nbsp; Duration: 6 Months</p>
            <p>♧ &nbsp; Price: ₹50,000</p>
            <p>♟ &nbsp; Instructor: Ancila</p>
          </div>

          <Link href="/register" className="enroll-btn">
            Enroll Now →
          </Link>

        </div>

      </section>

      {/* Course Overview */}

      <section className="react-overview">

        <div>
          <h3>Course Overview</h3>

          <p>
            Python Full Stack Development covers both frontend
            and backend technologies. In this course, you will
            learn Python, HTML, CSS, JavaScript, Django and
            database management to build complete web applications.
          </p>
        </div>

        <div>
          <h3>What You'll Learn</h3>

          <ul>
            <li>✓ Python Fundamentals</li>
            <li>✓ HTML, CSS & JavaScript</li>
            <li>✓ Django Framework</li>
            <li>✓ Database Management</li>
            <li>✓ Build Real Projects</li>
          </ul>
        </div>

      </section>

      <Footer />
    </>
  );
}
