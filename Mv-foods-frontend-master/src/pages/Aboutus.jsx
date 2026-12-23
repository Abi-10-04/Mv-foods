import React from "react";
import AboutImg from "../assets/about.png";

const About = () => {
  return (
   <div className="min-h-screen bg-gradient-to-br bg-[#FAF8F2] py-6 px-4">
   
    <div className="mx-auto mt-5 px-6 grid grid-cols-1 md:grid-cols-2 items-center gap-10">

        
        {/* LEFT IMAGE */}
        <div className="flex justify-center">
          <img
            src={AboutImg}
            alt="MagizhVadhani Foods Family Meal"
            className="max-w-full h-[300px] md:h-[350px] object-cover rounded-2xl shadow-lg border-4 border-[#2E8B57]"
          />
        </div>

        {/* RIGHT CONTENT */}
        <div>
          <h2 className="text-3xl md:text-4xl font-bold text-[#0F2F1F] mb-4">
            Real Food{" "}
            <span className="text-[#E13A2B] italic">Together.</span>
          </h2>

          <p className="text-gray-700 text-base leading-7 mb-6">
            At every table, we choose care over shortcuts. Born in a mother’s
            kitchen, <span className="font-semibold">MagizhVadhani Foods</span>{" "}
            brings you authentic Indian snacks made with honest ingredients,
            minimal processing, and zero fluff. Perfect for school tiffins,
            office breaks, and evening cravings—so families snack better, feel
            lighter, and smile more.
          </p>

       
        </div>

      </div>
 
      <div className="max-w-5xl mx-auto px-6 py-10">

        {/* Section Title */}
        <h2 className="text-green-700 font-semibold text-lg mb-3">
          About MagizhVadhani Foods
        </h2>

        {/* Intro Paragraph */}
        <p className="text-gray-700 text-sm leading-6 mb-4">
          Welcome to MagizhVadhani Foods, your trusted destination for authentic
          and flavour-rich Indian snacks, crafted with love and tradition from
          the heart of Coimbatore. We are passionate about delivering
          time-honoured Indian flavours to your doorstep, ensuring every bite
          brings back the joy of traditional Indian snacking.
        </p>

        <p className="text-gray-700 text-sm leading-6 mb-6">
          MagizhVadhani Foods was born from a heartfelt desire to preserve and
          share India’s rich snacking heritage. Rooted in the culturally vibrant
          town of Nagercoil, our journey began with a simple mission—to bring
          genuine, high-quality Indian snacks made using traditional recipes to
          snack lovers everywhere. Backed by a team of passionate food
          enthusiasts, we carefully curate snacks that reflect India’s diverse
          culinary legacy.
        </p>

        {/* What Sets Us Apart */}
        <h3 className="text-green-700 font-semibold text-sm mb-3">
          What Sets Us Apart
        </h3>

        <div className="space-y-4 text-sm text-gray-700 leading-6">
          <p>
            <span className="font-semibold">Authenticity</span>
            <br />
            We proudly source our snacks from skilled local artisans and
            traditional makers who have mastered their craft over generations.
            Every product reflects the true essence of India’s regional flavours.
          </p>

          <p>
            <span className="font-semibold">Quality Assurance</span>
            <br />
            Quality is at the core of everything we do. Each snack goes through
            strict quality checks to ensure freshness, taste, and superior
            standards in every pack you receive.
          </p>

          <p>
            <span className="font-semibold">Curated Selection</span>
            <br />
            Our offerings are thoughtfully handpicked from various regions of
            India, celebrating unique flavours and textures to give you a
            delightful and diverse snacking experience.
          </p>

          <p>
            <span className="font-semibold">Convenience</span>
            <br />
            With MagizhVadhani Foods, enjoying authentic Indian snacks is easy
            and hassle-free. Explore, order, and enjoy your favourite snacks
            online with just a few clicks—from our kitchen to your home.
          </p>
        </div>

        {/* Vision */}
        <h3 className="text-green-700 font-semibold text-lg mt-6 mb-3">
          Our Vision
        </h3>

        <p className="text-gray-700 text-sm leading-6 mb-6">
          Our vision is to establish MagizhVadhani Foods as a trusted name for
          authentic Indian snacks—starting from Nagercoil and reaching snack
          lovers across India and beyond. We aim to connect people worldwide
          with the timeless flavours and traditions of Indian cuisine.
        </p>

        {/* Closing */}
        <p className="text-gray-700 text-sm leading-6">
          Join us on this flavourful journey.
          <br />
          We warmly invite you to be part of the MagizhVadhani Foods family.
          Whether you’re rediscovering childhood favourites or experiencing
          Indian snacks for the first time, we promise a delightful and
          unforgettable taste journey. Explore our collection and let the magic
          of Indian flavours bring happiness to every bite.
        </p>

        <p className="text-gray-700 text-sm leading-6 mt-4">
          Thank you for choosing MagizhVadhani Foods. We look forward to serving
          you the true taste of tradition! ❤️
        </p>
      </div>
    </div>
  );
};

export default About;
