
import Nav from "../../components/Navbar";
import Footer from "../../components/Footer";
import Link from "next/link";
import "../../style.css";

export default function MachineLearningCourse() {
  return (
    <>
      <Nav />

      <section className="react-details">

        <div className="react-course-image">
          <img
            src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg"
            alt="Machine Learning"
          />
          <h2>Machine Learning</h2>
        </div>

        <div className="react-course-content">
          <h1>Machine Learning Course</h1>

          <p>
            Learn how computers can analyze data, identify
            patterns and make predictions. Explore machine
            learning algorithms and build intelligent
            applications using Python.
          </p>

          <div className="react-info">
            <p>◷ &nbsp; Duration: 5 Months</p>
            <p>♧ &nbsp; Price: ₹35,000</p>
            <p>♟ &nbsp; Instructor: Vidhiya</p>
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
            Machine Learning is a branch of Artificial
            Intelligence that enables computers to learn
            from data. This course introduces important
            algorithms, data processing techniques and
            practical machine learning projects using Python.
          </p>
        </div>

        <div>
          <h3>What You'll Learn</h3>

          <ul>
            <li>✓ Python for Machine Learning</li>
            <li>✓ NumPy & Pandas</li>
            <li>✓ Data Cleaning & Processing</li>
            <li>✓ Supervised Learning</li>
            <li>✓ Unsupervised Learning</li>
            <li>✓ Regression & Classification</li>
            <li>✓ Build ML Projects</li>
          </ul>
        </div>

      </section>

      <Footer />
    </>
  );
}
