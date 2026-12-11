
import Nav from "../../components/Navbar";
import Footer from "../../components/Footer";
import Link from "next/link";
import "../../style.css";

export default function NextCourse() {
  return (
    <>
      <Nav />

      <section className="react-details">

        {/* Course Image */}

        <div className="react-course-image">
          <img
            src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg"
            alt="Next.js"
          />

          <h2>Next.js</h2>
        </div>

        {/* Course Content */}

        <div className="react-course-content">

          <h1>Next.js</h1>

          <p>
            Learn Next.js from scratch and build fast,
            modern and SEO-friendly web applications.
          </p>

          <div className="react-info">
            <p>◷ &nbsp; Duration: 4 Months</p>
            <p>♧ &nbsp; Price: ₹30,000</p>
            <p>♟ &nbsp; Instructor: Murshidha</p>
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
            Next.js is a React framework used to build
            modern web applications. In this course,
            you will learn routing, layouts, server
            components, API routes and deployment.
          </p>
        </div>

        <div>
          <h3>What You'll Learn</h3>

          <ul>
            <li>✓ Next.js Fundamentals</li>
            <li>✓ App Router & Routing</li>
            <li>✓ Server & Client Components</li>
            <li>✓ API Routes</li>
            <li>✓ Build Real Projects</li>
          </ul>
        </div>

      </section>

      <Footer />
    </>
  );
}
