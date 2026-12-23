import { useState } from "react";
import {
  PhoneOutlined,
  MessageOutlined,
} from "@ant-design/icons";
import Button from "../components/ui/Button";
import FAQ from "../components/sections/faq-section";
import FootImage from "../components/sections/footImage";

import Img1 from "../../src/assets/gifting/img1.png";
import Img2 from "../../src/assets/gifting/img2.png";
import Img3 from "../../src/assets/gifting/img3.png";
import GiftBanner from "../../src/assets/gifting/banner.webp";
import GiftEnquiryForm from "../components/sections/GiftEnquiryForm";

export default function Gifting() {
  const [activeTab, setActiveTab] = useState("decide");

  const imageBox =
    "w-full max-w-md h-[320px] md:h-[380px] rounded-3xl object-cover shadow-xl";

  return (
    <div className="min-h-screen bg-[#FAF8F2] py-6 px-4">
      {/* Banner */}
      <div className="w-full mb-6">
        <img
          src={GiftBanner}
          alt="Wellness Gifting"
          className="w-full h-[260px] md:h-[360px] object-cover rounded-2xl shadow-lg"
        />
      </div>

      {/* Header */}
      <div className="text-center mt-6 mb-8">
        <h1 className="text-2xl md:text-4xl font-bold text-gray-900">
          Wellness Gifting To <span className="text-red-600">Team</span>
        </h1>
      </div>

      {/* Tabs */}
      <div className="flex justify-center mb-12">
        <div className="inline-flex bg-white border border-gray-300 rounded-full p-1">
          {["decide", "curate", "delight"].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-8 py-2 rounded-full font-medium transition-all ${
                activeTab === tab
                  ? "bg-green-700 text-white"
                  : "text-gray-600 hover:text-gray-900"
              }`}
            >
              {tab.charAt(0).toUpperCase() + tab.slice(1)}
            </button>
          ))}
        </div>
      </div>

      <div className="max-w-7xl mx-auto">
        {/* ================= Decide ================= */}
        {activeTab === "decide" && (
          <div className="grid md:grid-cols-2 gap-10 items-center">
            <div className="flex justify-center">
              <img src={Img1} alt="Decide" className={imageBox} />
            </div>

            <div className="space-y-6">
              <h2 className="text-4xl font-bold text-gray-900">
                The moment you decide
              </h2>

              <p className="text-lg text-gray-700">
                Choose <strong>care over calories</strong> and reach out.
              </p>

              <p className="text-lg font-bold text-gray-900">
                Call 8431359381
              </p>

              <a
                href="mailto:support@healthymaster.in"
                className="text-green-700 font-bold"
              >
                support@healthymaster.in
              </a>

              <div className="flex gap-4 pt-4">
                <Button variant="outline">
                  <MessageOutlined className="mr-2" />
                  Let's Chat
                </Button>

                <Button>
                  <PhoneOutlined className="mr-2" />
                  Call Now
                </Button>
              </div>
            </div>
          </div>
        )}

        {/* ================= Curate ================= */}
        {activeTab === "curate" && (
          <div className="grid md:grid-cols-2 gap-10 items-center">
            <div className="flex justify-center md:order-1 order-2">
              <img src={Img2} alt="Curate" className={imageBox} />
            </div>

            <div className="space-y-6 md:order-2 order-1">
              <h2 className="text-4xl font-bold text-gray-900">
                Show you care — with{" "}
                <span className="text-red-600">health</span>
              </h2>

              <p className="text-lg text-gray-700">
                Thoughtfully curated gifting hampers made with{" "}
                <strong>100% natural ingredients</strong>, crafted for
                wellness-focused celebrations.
              </p>

          
            </div>
          </div>
        )}

        {/* ================= Delight ================= */}
        {activeTab === "delight" && (
          <div className="grid md:grid-cols-2 gap-10 items-center">
            <div className="flex justify-center">
              <img src={Img3} alt="Delight" className={imageBox} />
            </div>

            <div className="space-y-6">
              <h2 className="text-4xl font-bold text-gray-900">
                Delight with every <span className="text-red-600">bite!</span>
              </h2>

              <ul className="space-y-3 text-lg text-gray-700">
                {[
                  "Customizable hampers",
                  "Premium packaging",
                  "India-wide delivery",
                  "Corporate & personal gifting",
                ].map((item) => (
                  <li key={item} className="flex items-center gap-2">
                    <span className="text-green-600 font-bold">✓</span>
                    {item}
                  </li>
                ))}
              </ul>

            </div>
          </div>
        )}
      </div>

    <div className="min-h-screen bg-gray-50 py-5 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-0 items-stretch">
          {/* Left - Image Section */}
          <div className=" flex items-center justify-center  rounded-l-3xl">
            <div className="relative max-w-lg">
              <img
                src="https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?w=600&h=500&fit=crop"
                alt="Gift card with celebration"
                className="w-full h-auto rounded-2xl shadow-lg"
              />
            </div>
          </div>

          {/* Right - Content Section */}
          <div className="bg-amber-100 p-2 md:p-12 flex flex-col justify-center rounded-r-3xl">
            <h2 className="text-4xl md:text-5xl sm:text-2xl font-bold text-gray-900 mb-6 leading-tight">
              Show you care — with the gift of{' '}
              <span className="text-red-600">health!</span>
            </h2>
            
            <div className="space-y-5 text-lg text-gray-800 leading-relaxed">
              <p>
                At <span className="font-bold text-gray-900">Healthy Master</span>, we believe the best gifts are the ones that nourish both heart and body. Our{' '}
                <span className="font-bold text-gray-900">exclusive gifting hampers</span> are packed with{' '}
                <span className="font-bold text-gray-900">wholesome, guilt-free snacks</span> — from crunchy dry fruits and seed mixes to delicious roasted delights — all made with{' '}
                <span className="font-bold text-gray-900">100% natural ingredients and zero preservatives.</span>
              </p>
              
              <p>
                Whether it's{' '}
                <span className="font-bold text-gray-900">
                  festive celebrations, corporate milestones, or special occasions
                </span>
                , our hampers add a touch of wellness to every moment. Beautifully packed and customizable, they are perfect for spreading joy and good health to your loved ones, employees, or clients.
              </p>
            </div>

            <div className="mt-8">
              <button className="inline-block px-10 py-4 bg-amber-100 border-3 border-gray-900 text-gray-900 rounded-full font-bold text-lg hover:bg-gray-900 hover:text-white transition-all duration-300 shadow-md hover:shadow-lg transform hover:-translate-y-1">
                Place Order
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
    <GiftEnquiryForm/>
    <FAQ/>
    <FootImage/>
    </div>
  );
}
