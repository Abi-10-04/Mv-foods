import { useState } from "react";
import {
  MailOutlined,
  EnvironmentOutlined,
  PhoneOutlined,
  StarOutlined,
} from "@ant-design/icons";
import InputField from "../components/ui/input";
import BannerContact from "../../src/assets/contact/banner-con.webp";

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  const validateField = (name, value) => {
    switch (name) {
      case "name":
        if (!value.trim()) return "Name is required";
        if (value.length < 2) return "Name must be at least 2 characters";
        return "";

      case "email":
        if (!value.trim()) return "Email is required";
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(value)) return "Invalid email address";
        return "";

      case "message":
        if (!value.trim()) return "Message is required";
        if (value.length < 10)
          return "Message must be at least 10 characters";
        return "";

      default:
        return "";
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({ ...prev, [name]: value }));

    if (touched[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: validateField(name, value),
      }));
    }
  };

  const handleBlur = (e) => {
    const { name, value } = e.target;

    setTouched((prev) => ({ ...prev, [name]: true }));
    setErrors((prev) => ({
      ...prev,
      [name]: validateField(name, value),
    }));
  };

  const handleSubmit = () => {
    const newErrors = {};
    Object.keys(formData).forEach((key) => {
      const error = validateField(key, formData[key]);
      if (error) newErrors[key] = error;
    });

    setErrors(newErrors);
    setTouched({ name: true, email: true, message: true });

    if (Object.keys(newErrors).length === 0) {
      setIsSubmitting(true);

      setTimeout(() => {
        setIsSubmitting(false);
        setSubmitSuccess(true);
        setFormData({ name: "", email: "", message: "" });
        setTouched({});

        setTimeout(() => setSubmitSuccess(false), 3000);
      }, 1000);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br bg-[#FAF8F2] py-6 px-4">
          <div className="w-full bg-white ">
            <div className="w-full mx-auto ">
              <img
                src={BannerContact}
                alt="Traditional Snacks"
                className="w-full h-[260px] md:h-[360px] object-cover rounded-2xl shadow-lg"
              />
            </div>
          </div>
      <div className="max-w-6xl mx-auto mt-10">
        <div className="grid md:grid-cols-2 gap-12">
          {/* LEFT */}
          <div className="space-y-8">
            <div>
              <h1 className="text-3xl font-bold mb-4">Contact Us</h1>
              <p className="text-gray-600">
                We are committed to processing your information to contact you
                and discuss your project.
              </p>
            </div>

            <div className="space-y-6">
              <InfoItem
                icon={<MailOutlined />}
                text="example@teamwebflow.com"
              />
              <InfoItem
                icon={<EnvironmentOutlined />}
                text="4074 Ebert Summit Suite 375, Lake Leonardchester"
              />
              <InfoItem icon={<PhoneOutlined />} text="+44 123 654 7890" />
            </div>
          </div>

          {/* RIGHT */}
          <div className="bg-white rounded-2xl shadow-lg p-8 border-2 border-[#2E8B57] space-y-6">
            <InputField
              name="name"
              placeholder="Name"
              value={formData.name}
              onChange={handleChange}
              onBlur={handleBlur}
              error={errors.name}
              touched={touched.name}
            />

            <InputField
              type="email"
              name="email"
              placeholder="Email"
              value={formData.email}
              onChange={handleChange}
              onBlur={handleBlur}
              error={errors.email}
              touched={touched.email}
            />

            <InputField
              as="textarea"
              name="message"
              placeholder="Message"
              rows={5}
              value={formData.message}
              onChange={handleChange}
              onBlur={handleBlur}
              error={errors.message}
              touched={touched.message}
            />

          
            <button
              onClick={handleSubmit}
              disabled={isSubmitting}
              className={`w-full py-2 rounded-lg font-semibold cursor-pointer text-white transition-all
                ${
                  isSubmitting
                    ? "bg-[#2E8B57]"
                    : submitSuccess
                    ? "bg-[#2E8B57]"
                    : "bg-[#2E8B57] hover:bg-green-700 hover:-translate-y-0.5"
                }
              `}
            >
              {isSubmitting
                ? "SUBMITTING..."
                : submitSuccess
                ? "SUBMITTED!"
                : "SUBMIT"}
            </button>

            {submitSuccess && (
              <p className="text-center text-green-600 font-medium">
                Thank you! Your message has been sent.
              </p>
            )}
          </div>
        </div>
      </div>
      
    </div>
  );
}

/* 🔹 Info Row Component */
function InfoItem({ icon, text }) {
  return (
    <div className="flex items-start gap-4">
      <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center text-orange-500 text-xl">
        {icon}
      </div>
      <p className="pt-2 font-medium text-gray-900">{text}</p>
    </div>
  );
}
