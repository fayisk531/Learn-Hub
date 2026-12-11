
import Nav from "../../components/Navbar";
import Footer from "../../components/Footer";
import Link from "next/link";
import "../../style.css";

export default function WebDesignCourse() {
  return (
    <>
      <Nav />

      <section className="react-details">

        {/* Course Image */}

        <div className="react-course-image">
          <div style={{ fontSize: "100px" }}>🎨</div>
          <h2>Web Design</h2>
        </div>

        {/* Course Content */}

        <div className="react-course-content">

          <h1>Web Design</h1>

          <p>
            Learn modern web design and create beautiful,
            responsive and user-friendly websites using
            HTML, CSS and modern design techniques.
          </p>

          <div className="react-info">
            <p>◷ &nbsp; Duration: 5 Months</p>
            <p>♧ &nbsp; Price: ₹35,000</p>
            <p>♟ &nbsp; Instructor: Rohith</p>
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
            Web Design focuses on creating attractive and
            user-friendly websites. Learn website layouts,
            color combinations, typography and responsive
            design to build professional websites.
          </p>
        </div>

        <div>
          <h3>What You'll Learn</h3>

          <ul>
            <li>✓ HTML Fundamentals</li>
            <li>✓ CSS & Flexbox</li>
            <li>✓ CSS Grid & Animations</li>
            <li>✓ Responsive Web Design</li>
            <li>✓ Build Real Websites</li>
          </ul>
        </div>

      </section>

      <Footer />
    </>
  );
}
