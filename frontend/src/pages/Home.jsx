import Hero from "../components/Hero";
import HomeAdditions from "../components/HomeAdditions";
import FAQ from "../components/FAQ";
import CircularTestimonials from "../components/CircularTestimonials";

// Testimonial Assets
import ceoImg from "../assets/CEO.jpeg";
import mdImg from "../assets/MD.jpeg";
import seniorImg from "../assets/SENIOR.jpeg";

const testimonialsData = [
  {
    name: "Hemant Sharma",
    designation: "CEO",
    quote: "ASI Tech has completely transformed our operations. Their innovative solutions and dedicated support have helped us scale our business to new heights with unmatched efficiency.",
    src: ceoImg
  },
  {
    name: "Asmita Adhikari",
    designation: "Managing Director",
    quote: "The level of professionalism and technical expertise shown by the team is exceptional. They didn't just build a tool; they delivered a strategic asset that has optimized our entire workflow.",
    src: mdImg
  },
  {
    name: "Rupesh Bajracharya",
    designation: "Senior Developer",
    quote: "Building with the foundations provided by ASI Tech has been a seamless experience. Their clean architecture and robust tools allow our team to focus on innovation rather than infrastructure.",
    src: seniorImg
  }
];

const Home = ({ theme }) => {
  return (
    <main>
      <section id="home">
        <Hero theme={theme} />
      </section>
      <HomeAdditions theme={theme} />
      <CircularTestimonials testimonials={testimonialsData} theme={theme} />
      <FAQ theme={theme} />
    </main>
  );
};

export default Home;
