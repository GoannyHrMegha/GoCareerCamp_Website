import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import Image from "next/image";

export default function Home() {
  return (
    <>
      <Navbar />

      {/* HERO SECTION */}
    {/* HERO SECTION */}
<section
  id="home"
  className="relative h-screen flex items-center justify-center pt-25"
>

        <Image
          src="/images/hero.jpg"
          alt="Go Career Camp"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-blue-900/70"></div>

        <div className="relative z-10 text-center text-white px-6 max-w-4xl">
          <h1 className="text-6xl md:text-7xl font-bold mb-12">

            Build Your Career with <span>Go Career Camp</span>
          </h1>
          <p className="text-xl md:text-2xl leading-relaxed">
  Industry-focused internship and training program designed to make
  students job-ready and confident professionals. Learn real skills,
  work on real projects, and grow with real guidance.
</p>

        </div>
      </section>

     {/* ABOUT */}
<section id="about" className="py-16 bg-gray-50">
  <div className="max-w-7xl mx-auto px-6">
    <h2 className="text-3xl font-bold mb-10 text-center text-blue-900">
      About Go Career Camp
    </h2>

    <div className="grid md:grid-cols-2 gap-10 items-stretch">
      
      {/* Image */}
      <img
        src="/images/img.jpg"
        alt=""
        className="rounded-xl shadow-lg w-full h-full object-cover"
      />

      {/* Info Card */}
      <div className="bg-blue-900 text-white rounded-xl p-9 shadow-lg flex items-center">
        <p className="text-lg md:text-xl leading-relaxed">
          Go Career Camp is a structured internship and training
          certification program by Goanny Technologies. It is designed to
          transform students, freshers, and job seekers into
          industry-ready professionals through real-world exposure,
          mentorship, and skill development.
        </p>
      </div>

    </div>
  </div>
</section>


    {/* PROBLEM */}
<section className="min-h-screen flex items-center bg-blue-900">
  <div className="max-w-7xl mx-auto px-6 w-full">

    <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center text-white">
      The Problem We Solve
    </h2>

    <div className="grid md:grid-cols-2 gap-10 items-stretch">

      {/* Text Card */}
      <div className="bg-white text-blue-900 rounded-xl p-8 shadow-lg flex items-center">
        <p className="text-lg md:text-xl leading-relaxed">
          Thousands of students graduate every year, but very few are truly
          industry-ready. Companies demand skills, not just degrees. Most
          freshers lack hands-on experience and communication confidence.
        </p>
      </div>

      {/* Image */}
      <img
        src="/images/img1.jpg"
        alt=""
        className="rounded-xl shadow-lg w-full h-full object-cover"
      />

    </div>

  </div>
</section>
{/* SOLUTION */}
<section className="min-h-screen flex items-center bg-gray-50">
  <div className="max-w-7xl mx-auto px-6 w-full">

    <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center text-blue-900">
      Our Solution
    </h2>

    <div className="grid md:grid-cols-2 gap-10 items-stretch">

      {/* Image */}
      <img
        src="/images/inte.jpg"
        alt=""
        className="rounded-xl shadow-lg w-full h-full object-cover"
      />

      {/* Text Card */}
      <div className="bg-blue-900 text-white rounded-xl p-8 shadow-lg flex items-center">
        <p className="text-lg md:text-xl leading-relaxed">
          We bridge this gap through practical training, live projects,
          daily mentorship, and personality development.
        </p>
      </div>

    </div>

  </div>
</section>


      {/* PROGRAM HIGHLIGHTS */}
<section id="program" className="py-16 bg-blue-900">
  <div className="max-w-7xl mx-auto px-6 text-center">

    <h2 className="text-3xl font-bold mb-10 text-white">
      Program Highlights
    </h2>

    <div className="grid md:grid-cols-3 gap-6">
      {[
        "3-Month Structured Program",
        "Real-Time Industry Projects",
        "Daily Mentorship & Monitoring",
        "Personality & Communication Training",
        "Internship Certificate",
        "Affordable Monthly Fees",
      ].map((item, index) => (
        <div
          key={index}
          className="bg-white text-blue-900 rounded-xl p-6 shadow-lg hover:shadow-xl transition"
        >
          <p className="font-semibold text-lg">{item}</p>
        </div>
      ))}
    </div>

  </div>
</section>


     {/* SKILLS & LEARNING */}
<section id="skills" className="py-16 bg-gray-50">
  <div className="max-w-7xl mx-auto px-6">

    <h2 className="text-3xl font-bold text-center mb-12 text-blue-900">
      Skills & Learning
    </h2>

    {/* Content + Side Image */}
    <div className="grid md:grid-cols-2 gap-10 items-center mb-14">

      {/* Content Side */}
      <div>

        {/* Skill Cards */}
        <div className="grid sm:grid-cols-1 gap-6 mb-8">
          {[
            "Domain-Specific Tech Skills (as per stream)",
            "Project Management Tools",
            "English Communication",
            "Professional Behaviour",
            "Soft Skills & Personality Growth",
          ].map((skill, index) => (
            <div
              key={index}
              className="bg-blue-900 text-white p-6 rounded-xl shadow-lg hover:bg-blue-800 transition"
            >
              <p className="font-semibold text-center">{skill}</p>
            </div>
          ))}
        </div>

      </div>

      {/* Image Side */}
      <div>
        <img
          src="/images/skills.jpg"
          alt="Skills Learning"
          className="rounded-xl shadow-lg w-full object-cover max-h-[500px]"
        />
      </div>

    </div>

    {/* Bottom Information Card */}
    <div className="bg-blue-900 text-white rounded-xl p-8 shadow-lg max-w-9xl mx-auto text-center">
      <p className="text-lg leading-relaxed">
        Through this program, you’ll gain in-demand technical skills like
        coding, debugging, UI/UX design, testing, and digital marketing
        tools — based on your chosen track. Alongside, you’ll develop soft
        skills such as spoken English, confidence building, presentation
        skills, teamwork, and professional communication. Together, these
        skills will prepare you for real-world challenges and job
        interviews.
      </p>
    </div>

  </div>
</section>


      {/* CTA */}
      <section
        id="contact"
        className="py-20 bg-gradient-to-r from-blue-900 to-blue-900 text-white text-center"
      >
        <h2 className="text-3xl font-bold mb-6">
          Start your career journey with Go Career Camp today
        </h2>

        <button className="bg-white text-blue-900 px-8 py-3 rounded-full font-semibold hover:bg-gray-200 transition">
          Apply Now
        </button>
      </section>
      <Footer/>
    </>
  );
}
