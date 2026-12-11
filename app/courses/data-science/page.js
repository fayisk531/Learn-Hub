
import Nav from "../../components/Navbar";
import Footer from "../../components/Footer";
import Link from "next/link";
import "../../style.css";

export default function DataScienceCourse() {
  return (
    <>
      <Nav />

      <section className="react-details">

        {/* Course Image */}

        <div className="react-course-image">
          <div style={{ fontSize: "100px" }}>📊</div>
          <h2>Data Science</h2>
        </div>

        {/* Course Content */}

        <div className="react-course-content">

          <h1>Data Science</h1>

          <p>
            Learn data analysis, Python programming and
            machine learning to discover useful insights
            from real-world data.
          </p>

          <div className="react-info">
            <p>◷ &nbsp; Duration: 5 Months</p>
            <p>♧ &nbsp; Price: ₹40,000</p>
            <p>♟ &nbsp; Instructor: Arjun</p>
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
            Data Science is the process of collecting,
            analyzing and interpreting data. In this course,
            you will learn Python, data visualization,
            statistics and machine learning fundamentals.
          </p>
        </div>

        <div>
          <h3>What You'll Learn</h3>

          <ul>
            <li>✓ Python Programming</li>
            <li>✓ Data Analysis</li>
            <li>✓ Pandas & NumPy</li>
            <li>✓ Data Visualization</li>
            <li>✓ Machine Learning Basics</li>
          </ul>
        </div>

      </section>

      <Footer />
    </>
  );
}
