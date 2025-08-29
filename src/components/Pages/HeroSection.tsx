import { collegePng, unionPng } from "@/assets/images";
import { Button } from "@/components/ui/button";
// import heroStudents from "@/assets/hero-students-iot.jpg";
import { useState } from "react";
import { ChevronDown, Users, Award } from "lucide-react";
import heroImage from "/banner_iot.webp";

const HeroSection = () => {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    element?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center bg-gradient-to-br from-secondary to-iot-blue-light overflow-hidden"
    >
      {/* Background image with overlay */}
      <div className="absolute inset-0">
        <img
          src={heroImage}
          alt="Students working with IoT and Robotics Technology"
          className="w-full h-full object-cover opacity-30 z-50"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-primary/80 via-primary/40 to-transparent"></div>
      </div>

      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 right-20 w-64 h-64 border-2 border-white/20 rounded-full animate-pulse"></div>
        <div className="absolute bottom-20 left-20 w-32 h-32 border border-white/10 rounded-full animate-ping"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 border border-white/5 rounded-full"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl">
          <h1 className="text-5xl lg:text-7xl font-bold mb-6 text-white">
            Unlock New Horizons with{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-300 to-purple-300">
              IoT & Robotics
            </span>
          </h1>
          <p className="text-xl lg:text-2xl mb-8 text-blue-100 max-w-2xl">
            Join us to explore, create and innovation in the field of robotics.
          </p>

          <div className="flex flex-wrap gap-4">
            <Button
              size="lg"
              variant="destructive"
              className="text-lg px-8 py-4 rounded-full hover:scale-105 transition-transform shadow-lg"
              onClick={() => scrollToSection("contact")}
            >
              <Users className="w-5 h-5 mr-2" />
              Join the Club
            </Button>

            <Button
              size="lg"
              variant="secondary"
              className="text-lg px-8 py-4 rounded-full hover:scale-105 transition-transform shadow-lg"
              onClick={() => scrollToSection("work")}
            >
              <Award className="w-5 h-5 mr-2" />
              Explore Our Work
            </Button>
          </div>
        </div>
      </div>

      {/* Welcome section at bottom */}
      <div className="absolute bottom-0 left-0 right-0 bg-primary py-6">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-center">
            <div className="flex items-center space-x-4">
              <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center">
                <div className="w-14 h-14 bg-primary rounded-full flex items-center justify-center">
                  <span className="text-white text-sm font-bold">
                    <img src={unionPng} alt="" />
                  </span>
                </div>
              </div>
              <h2 className="text-2xl lg:text-3xl font-bold text-white">
                WELCOME TO NEPATHYA IOT AND ROBOTICS UNION
              </h2>
              <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center">
                <div className="w-14 h-14 rounded-full flex items-center justify-center">
                  <span className="text-white text-lg font-bold">
                    <img src={collegePng} alt="" />
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
