// import React from 'react'
import Navbar from "../Components/Layout/Navbar";
import Hero from "../Components/Landing/Hero";
import States from "../Components/Landing/States";
import Cards from "../Components/Landing/Cards";
import Courses from "../Components/Landing/Courses";
import CareerPath from "../Components/Landing/CareerPath";
import Teachers from "../Components/Landing/Teachers";
import Exprience from "../Components/Landing/Exprience";
import Grid from "../Components/Landing/Grid";
import Footer from "../Components/Layout/Footer";
import BackToTop from "../Components/Common/BackToTop";
const HomePage = () => {
  return (
    <main>
      <Navbar variant="mint" />
      <Hero />
      <States />
      <Cards />
      <Courses />
      <CareerPath />
      <Teachers />
      <Exprience />
      <Grid />
      <Footer />
      <BackToTop />
    </main>
  );
};

export default HomePage;
