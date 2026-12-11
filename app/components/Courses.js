
import Link from "next/link";

export default function Courses() {
  return (
    <section className="courses">

      <div className="courses-heading">
        <h2>Featured Courses</h2>

        <Link href="/courses">
          View All →
        </Link>
      </div>

      <div className="course-container">

        {/* Card 1 */}
        <div className="course-card">

          <div className="course-icon">
            <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg" alt="Python" />
          </div>

          <h3>Python Full Stack</h3>

          <div className="course-info">
            <span>◷ 6 Months</span>
            <span>◷ ₹50,000</span>
          </div>

          <Link href="/courses/python" className="details-link">
            View Details →
          </Link>

        </div>

        {/* Card 2 */}
        <div className="course-card">

          <div className="course-icon">
            <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg" alt="React" />
          </div>

          <h3>React JS</h3>

          <div className="course-info">
            <span>◷ 4 Months</span>
            <span>◷ ₹30,000</span>
          </div>

          <Link href="/courses/react" className="details-link">
            View Details →
          </Link>

        </div>

        {/* Card 3 */}
        <div className="course-card">

          <div className="course-icon">
            <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg" alt="Next.js" />
          </div>

          <h3>Next.js</h3>

          <div className="course-info">
            <span>◷ 4 Months</span>
            <span>◷ ₹30,000</span>
          </div>

          <Link href="/courses/nextjs" className="details-link">
            View Details →
          </Link>

        </div>

      </div>

    </section>
  );
}
