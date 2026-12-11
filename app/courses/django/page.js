
import Nav from "../../components/Navbar";
import Footer from "../../components/Footer";
import Link from "next/link";
import "../../style.css";

export default function DjangoCourse() {
  return (
    <>
      <Nav />

      <section className="react-details">

        {/* Course Image */}

        <div className="react-course-image">
          <img
            src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/django/django-plain.svg"
            alt="Django"
          />

          <h2>Django</h2>
        </div>

        {/* Course Content */}

        <div className="react-course-content">

          <h1>Django Development</h1>

          <p>
            Learn Django framework and Python backend
            development. Build secure, powerful and
            dynamic web applications from scratch.
          </p>

          <div className="react-info">
            <p>◷ &nbsp; Duration: 4 Months</p>
            <p>♧ &nbsp; Price: ₹30,000</p>
            <p>♟ &nbsp; Instructor: Rinsi</p>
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
            Django is a powerful Python web framework
            used to build secure and scalable web
            applications. Learn backend development,
            database integration and authentication.
          </p>
        </div>

        <div>
          <h3>What You'll Learn</h3>

          <ul>
            <li>✓ Python Fundamentals</li>
            <li>✓ Django Framework</li>
            <li>✓ Models & Views</li>
            <li>✓ Database Management</li>
            <li>✓ Authentication System</li>
            <li>✓ Build Real Projects</li>
          </ul>
        </div>

      </section>

      <Footer />
    </>
  );
}
