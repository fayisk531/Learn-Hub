
import Nav from "../../components/Navbar";
import Footer from "../../components/Footer";
import Link from "next/link";
import "../../style.css";

export default function GraphicDesignCourse() {
  return (
    <>
      <Nav />

      <section className="react-details">

        <div className="react-course-image">
          <img
            src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/photoshop/photoshop-original.svg"
            alt="Graphic Design"
          />
          <h2>Graphic Design</h2>
        </div>

        <div className="react-course-content">
          <h1>Graphic Design Course</h1>

          <p>
            Learn to create creative and professional
            graphic designs. Explore colors, typography,
            layouts and design tools to create attractive
            visual content.
          </p>

          <div className="react-info">
            <p>◷ &nbsp; Duration: 4 Months</p>
            <p>♧ &nbsp; Price: ₹35,000</p>
            <p>♟ &nbsp; Instructor: Ramshi</p>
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
            Graphic design is the art of communicating
            ideas through visual content. In this course,
            you will learn design fundamentals and create
            professional graphics for digital and print media.
          </p>
        </div>

        <div>
          <h3>What You'll Learn</h3>

          <ul>
            <li>✓ Graphic Design Fundamentals</li>
            <li>✓ Color Theory & Typography</li>
            <li>✓ Logo Design</li>
            <li>✓ Adobe Photoshop Basics</li>
            <li>✓ Adobe Illustrator Basics</li>
            <li>✓ Social Media Poster Design</li>
            <li>✓ Build Real Design Projects</li>
          </ul>
        </div>

      </section>

      <Footer />
    </>
  );
}
