
import Nav from "../../components/Navbar";
import Footer from "../../components/Footer";
import Link from "next/link";
import "../../style.css";

export default function UIUXCourse() {
  return (
    <>
      <Nav />

      <section className="react-details">

        <div className="react-course-image">
          <img
            src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/figma/figma-original.svg"
            alt="UI UX Design"
          />
          <h2>UI/UX Design</h2>
        </div>

        <div className="react-course-content">
          <h1>UI/UX Design Course</h1>

          <p>
            Learn how to design beautiful, user-friendly
            websites and mobile applications. Understand
            user experience, interface design and modern
            design tools.
          </p>

          <div className="react-info">
            <p>◷ &nbsp; Duration: 5 Months</p>
            <p>♧ &nbsp; Price: ₹40,000</p>
            <p>♟ &nbsp; Instructor: Sajith</p>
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
            UI/UX design focuses on creating attractive
            and user-friendly digital experiences. Learn
            design principles, wireframing, prototyping
            and how to create professional interfaces
            using Figma.
          </p>
        </div>

        <div>
          <h3>What You'll Learn</h3>

          <ul>
            <li>✓ UI & UX Fundamentals</li>
            <li>✓ Design Principles & Typography</li>
            <li>✓ Color Theory</li>
            <li>✓ Wireframing & Prototyping</li>
            <li>✓ Figma Tools</li>
            <li>✓ Responsive UI Design</li>
            <li>✓ Build Real Design Projects</li>
          </ul>
        </div>

      </section>

      <Footer />
    </>
  );
}
