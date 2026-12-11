


import CourseList from "../components/CoursesList";
import Footer from "../components/Footer";
import Nav from "../components/Navbar";
import '../style.css'

export default function courses(){
    return(

        <>

    <Nav/>


    <section className="courses-hero">

      <div className="courses-hero-content">
        <h1>Our Courses</h1>

        <p>
          Choose from a wide range of courses to upskill yourself.
        </p>
        </div>

        <div className="courses-hero-image">
        <img
          src="https://static.vecteezy.com/system/resources/previews/003/715/685/non_2x/happy-graduation-day-of-students-celebrating-background-illustration-wearing-academic-dress-graduate-cap-and-holding-diploma-in-flat-style-vector.jpg"
          alt="Graduation cap and books"
        />
      </div>

    </section>


   <main>
    <CourseList/>
   </main>

    <Footer/>

    </>
    )
}