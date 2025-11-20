import React from "react";
import { FaEnvelope, FaLocationDot, FaPhone } from "react-icons/fa6";

const Contact = () => {
  return (
    <div className="py-30 bg-blue-50">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl text-dark font-bold mb-4">
            Get in Touch
          </h1>
          <p>Have Questions? Our team is here to help you with any inquiries</p>
        </div>
        <div className="flex flex-col md:flex-row items-start gap-6">
          <div className="w-full md:w-1/2 shadow-2xl p-12">
            <div className="mb-4 grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-dark/80 mb-2 font-semibold">
                  First name
                </label>
                <input
                  className="w-full px-6 py-2 rounded border border-dark/40 outline-none placeholder:text-dark/50
                 placeholder:text-sm"
                  placeholder="Enter first name"
                  type="text"
                />
              </div>

              <div>
                <label className="block text-dark/80 mb-2 font-semibold">
                  First name
                </label>
                <input
                  className="w-full px-6 py-2 rounded border border-dark/40 outline-none placeholder:text-dark/50
                 placeholder:text-sm"
                  placeholder="Enter Last name"
                  type="text"
                />
              </div>
            </div>

            <div className="mb-4">
              <div>
                <label className="block text-dark/80 mb-2 font-semibold">
                  Email Address
                </label>
                <input
                  className="w-full px-6 py-2 rounded border border-dark/40 outline-none placeholder:text-dark/50
                 placeholder:text-sm"
                  placeholder="Enter Emial Address"
                  type="text"
                />
              </div>
            </div>

            <div className="mb-4">
              <label className="block text-dark/80 mb-2 font-semibold">
                Subjects
              </label>
              <input
                className="w-full px-6 py-2 rounded border border-dark/40 outline-none placeholder:text-dark/50
                 placeholder:text-sm"
                placeholder="Enter Subjects"
                type="text"
              />
            </div>

            <div className="mb-4">
              <label className="block text-dark/80 mb-2 font-semibold">
                Message
              </label>
              <input
                className="w-full h-40 px-6 py-2 rounded border border-dark/40 outline-none placeholder:text-dark/50
                 placeholder:text-sm"
                placeholder="Enter Message"
                type="textarea"
              />
            </div>
            <button className=" w-full text-center bg-blue-600 text-white font-semibold rounded cursor-pointer py-3 ">
              Send Message
            </button>
          </div>
          {/* contact information */}
          <div className="w-full md:w-1/2">
            <div className="mb-6 shadow p-12">
              <h3 className="text-3xl text-dark font-bold ">
                Contact Information
              </h3>
              <div className="mt-6 flex items-center gap-4">
                <div className="w-12 h-12 bg-blue-200 rounded-full flex items-center justify-center">
                  <FaLocationDot className="text-xl text-blue-600 cursor-pointer" />
                </div>
                <div className="flex flex-cols gap-2">
                  <h1 className="text-xl font-bold text-dark mb-0">Adress</h1>
                  <p className="text-dark/80">
                    123 clout street, San Francisco,CA 94734
                  </p>
                </div>
              </div>

              <div className="mt-6 flex items-center gap-4">
                <div className="w-12 h-12 bg-blue-200 rounded-full flex items-center justify-center">
                  <FaPhone className="text-xl text-blue-600 cursor-pointer" />
                </div>
                <div className="flex flex-cols gap-2">
                  <h1 className="text-xl font-bold text-dark mb-0">Phone</h1>
                  <p className="text-dark/80">+54637273</p>
                </div>
              </div>

              <div className="mt-6 flex items-center gap-4">
                <div className="w-12 h-12 bg-blue-200 rounded-full flex items-center justify-center">
                  <FaEnvelope className="text-xl text-blue-600 cursor-pointer" />
                </div>
                <div className="flex flex-cols gap-2">
                  <h1 className="text-xl font-bold text-dark mb-0">Email</h1>
                  <p className="text-dark/80">lethost@gmail.com</p>
                </div>
              </div>
            </div>

            <div className="shadow-2xl px-12 pt-12 py-4">
              <h3 className="text-xl text-dark font-bold mb-6">
                Supports Hours
              </h3>
              <ul className="space-y-4">
                <li className="flex items-center justify-between">
                  <span className="text-dark/80">Monday-Friday</span>
                  <span className="text-dark font-bold">24/7</span>
                </li>
                <li className="flex items-center justify-between">
                  <span className="text-dark/80">Saturday</span>
                  <span className="text-dark font-bold">24/7</span>
                </li>
                <li className="flex items-center justify-between">
                  <span className="text-dark/80">Sunday</span>
                  <span className="text-dark font-bold">24/7</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
