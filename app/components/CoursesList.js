
"use client";

import { useState } from "react";
import Link from "next/link";

export default function CourseList() {

  const [activeCategory, setActiveCategory] = useState("All");
  const [search, setSearch] = useState("");

  const courses = [
    {
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg",
      title: "Python Full Stack",
      duration: "6 Months",
      price: "₹50,000",
      category: "Programming",
      link: "/courses/python"
    },
    {
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg",
      title: "React JS",
      duration: "4 Months",
      price: "₹30,000",
      category: "Programming",
      link: "/courses/react"
    },
    {
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg",
      title: "Next.js",
      duration: "4 Months",
      price: "₹30,000",
      category: "Programming",
      link: "/courses/next"
    },
    {
      icon: "📊",
      title: "Data Science",
      duration: "5 Months",
      price: "₹40,000",
      category: "Data Science",
      link: "/courses/data-science"
    },
    {
      icon: "🎨",
      title: "Web Design",
      duration: "5 Months",
      price: "₹35,000",
      category: "Design",
      link: "/courses/design"
    },
    {
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/django/django-plain.svg",
      title: "Django",
      duration: "4 Months",
      price: "₹30,000",
      category: "Others",
      link: "/courses/django"
    },




    
{
  title: "Java Development",
  category: "Programming",
  duration: "4 Months",
  price: "₹25,000",
  icon: "☕",
  link: "/courses/java"
},
{
  title: "Node.js",
  category: "Programming",
  duration: "4 Months",
  price: "₹30,000",
  icon: "https://imgs.search.brave.com/ag8c9p62o2Uw_YrOnOQfWKRM4Ma_DxgQtf5v-0oirtQ/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9sb2dv/d2lrLmNvbS9jb250/ZW50L3VwbG9hZHMv/aW1hZ2VzL25vZGUt/anM2MzA0LmxvZ293/aWsuY29tLndlYnA",
  link: "/courses/nodejs"
},
{
  title: "UI/UX Design",
  category: "Design",
  duration: "5 Months",
  price: "₹40,000",
  icon: "🎨",
  link: "/courses/ui-ux"
},
{
  title: "Graphic Design",
  category: "Design",
  duration: "4 Months",
  price: "₹35,000",
  icon: "🖌️",
  link: "/courses/graphics-design"
},
{
  title: "Machine Learning",
  category: "Data Science",
  duration: "5 Months",
  price: "₹35,000",
  icon: "🤖",
  link: "/courses/machine-learning"
},
{
  title: "Artificial Intelligence",
  category: "Data Science",
  duration: "4 Months",
  price: "₹30,000",
  icon: "🧠",
  link: "/courses/artificial-Intelligence"
},
{
  title: "Cyber Security",
  category: "Others",
  duration: "6 Months",
  price: "₹45,000",
  icon: "🔐",
  link: "/courses/cyber"
},
{
  title: "Cloud Computing",
  category: "Others",
  duration: "5 Months",
  price: "₹40,000",
  icon: "☁️",
  link: "/courses/cloud"
}

  ];

  const categories = [
    "All",
    "Programming",
    "Design",
    "Data Science",
    "Others"
  ];

  const filteredCourses = courses.filter((course) => {
    const matchesCategory =
      activeCategory === "All" ||
      course.category === activeCategory;

    const matchesSearch =
      course.title.toLowerCase().includes(search.toLowerCase());

    return matchesCategory && matchesSearch;
  });

  return (
    <section className="course-list">

      {/* Search and Filter */}

      <div className="course-toolbar">

        <input
          type="text"
          placeholder="⌕  Search courses..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="course-search"
        />

        <div className="category-buttons">

          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={
                activeCategory === category
                  ? "category-btn selected"
                  : "category-btn"
              }
            >
              {category}
            </button>
          ))}

        </div>

      </div>

      {/* Course Cards */}

      <div className="all-course-grid">

        {filteredCourses.length > 0 ? (

          filteredCourses.map((course, index) => (

            <div className="all-course-card" key={index}>

              <div className="all-course-icon">

                {course.icon.startsWith("http") ? (
                  <img src={course.icon} alt={course.title} />
                ) : (
                  <span>{course.icon}</span>
                )}

              </div>

              <h3>{course.title}</h3>

              <div className="all-course-info">
                <span>◷ {course.duration}</span>
                <span>• {course.price}</span>
              </div>

              <Link href={course.link} className="all-details-link">
                View Details →
              </Link>

            </div>

          ))

        ) : (
          <p className="no-courses">No courses found.</p>
        )}

      </div>

    </section>
  );
}
