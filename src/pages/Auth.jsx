import React from "react";
import { FaServer } from "react-icons/fa6";
import { useNavigate } from "react-router-dom";

const Auth = () => {
  const navigate = useNavigate();
  const [isLogin, setIsLogin] = React.useState(true);

  return (
    <div className="flex items-center justify-center h-screen">
      <div className="w-full max-w-xl mx-auto p-12 shadow">
        {/* Logo */}
        <div
          onClick={() => navigate("/")}
          className="flex items-center justify-center gap-2 mb-8 mx-auto cursor-pointer"
        >
          <FaServer className="text-blue-600 text-2xl" />
          <span className="text-3xl text-dark font-bold">LetHost</span>
        </div>

        {/* Title */}
        <h1 className="text-3xl text-dark font-bold text-center mb-4">
          {isLogin ? "Sign In" : "Sign Up"}
        </h1>

        {/* Full Name - only for Sign Up */}
        {!isLogin && (
          <div className="mb-4">
            <label className="block text-dark/80 font-bold mb-2" htmlFor="name">
              Full Name
            </label>
            <input
              className="w-full px-6 py-3 rounded border border-blue-600 outline-none placeholder:text-dark/50 placeholder:text-sm"
              placeholder="Enter Full Name"
              type="text"
              id="name"
            />
          </div>
        )}

        {/* Email */}
        <div className="mb-4">
          <label className="block text-dark/80 font-bold mb-2" htmlFor="email">
            Email Address
          </label>
          <input
            className="w-full px-6 py-3 rounded border border-blue-600 outline-none placeholder:text-dark/50 placeholder:text-sm"
            placeholder="Enter Email Address"
            type="email"
            id="email"
          />
        </div>

        {/* Password */}
        <div className="mb-6">
          <label
            className="block text-dark/80 font-bold mb-2"
            htmlFor="password"
          >
            Password
          </label>
          <input
            className="w-full px-6 py-3 rounded border border-blue-600 outline-none placeholder:text-dark/50 placeholder:text-sm"
            placeholder="Enter Password"
            type="password"
            id="password"
          />
        </div>

        {/* Confirm Password - only for Sign Up */}
        {!isLogin && (
          <div className="mb-6">
            <label
              className="block text-dark/80 font-bold mb-2"
              htmlFor="confirmPassword"
            >
              Confirm Password
            </label>
            <input
              className="w-full px-6 py-3 rounded border border-blue-600 outline-none placeholder:text-dark/50 placeholder:text-sm"
              placeholder="Enter Confirm Password"
              type="password"
              id="confirmPassword"
            />
          </div>
        )}

        {/* Remember / Forget */}
        <div className="mb-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <input type="checkbox" id="remember" />
            <label className="text-dark/80 font-semibold" htmlFor="remember">
              Remember me
            </label>
          </div>

          <a href="#" className="text-blue-600 hover:underline font-semibold">
            Forgot Password
          </a>
        </div>

        {/* Button */}
        <button className="w-full bg-blue-600 text-white font-bold rounded py-3 hover:bg-blue-700 transition">
          {isLogin ? "Login" : "Create Account"}
        </button>

        {/* Switch Auth Mode */}
        <p className="text-dark font-semibold text-center mt-2">
          {isLogin ? "Don't have an account?" : "Already have an account?"}
          <span
            onClick={() => setIsLogin(!isLogin)}
            className="text-blue-600 font-bold hover:underline cursor-pointer ml-2"
          >
            {isLogin ? "Sign Up" : "Login"}
          </span>
        </p>
      </div>
    </div>
  );
};

export default Auth;
