import React from 'react';
import Navbar from './components/Navbar/Navbar';
import Hero from './components/Hero/Hero';
import Courses from './components/Courses/Courses';
import Features from './components/Features/Features';
import Location from './components/Location/Location';
import Footer from './components/Footer/Footer';

function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <Courses />
      <Features />
      <Location />
      <Footer />
    </>
  );
}

export default App;
