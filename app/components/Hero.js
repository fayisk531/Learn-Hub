
import Link from "next/link";



export default function Hero() {
  return (
    <section className="hero">

      {/* Left Content */}
      <div className="hero-content">

        <h1>
          Learn New Skills
          <br />
          From <span>Anywhere</span>
        </h1>

        <p>
          Upgrade your skills with our expert-led
          <br />
          courses and build a better future.
        </p>

        <Link href="/courses" className="explore-btn">
          Explore Courses <span>→</span>
        </Link>

      </div>

      {/* Right Image */}
      <div className="hero-image">
        <img
          src="https://imgs.search.brave.com/rx9hiYa7fq-b9av1iGAaLgEZVwKNHGJV-71ngj3F49A/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9tZWRp/YS5pc3RvY2twaG90/by5jb20vaWQvMTM4/NzMzNzEwMi92aWRl/by9idXNpbmVzcy1t/YW4tY2hhcmFjdGVy/LXdvcmstYXQtbGFw/dG9wLWFuaW1hdGlv/bi1maW5hbmNpYWwt/Z3JhcGhzLWFuZC1j/aGFydHMtYnVzaW5l/c3MuanBnP3M9NjQw/eDY0MCZrPTIwJmM9/eEQ5dTJ6a09kaXJi/UnpKVTM1NEYtNnZV/ZEliblp6Ymx2ODV4/ZGc2MHZGUT0"
          alt="Student learning online"
          
        />
      </div>

    </section>
  );
}
