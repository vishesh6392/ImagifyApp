import React, { useContext, useEffect, useState } from "react";
import { assets } from "../assets/assets";
import { AppContext } from "../context/Appcontext";
import { motion } from "framer-motion";

function Login() {
  const [state, setState] = useState("signup");
  const {actions}=useContext(AppContext);
  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "auto";
    };
  }, []);

  return (
    <div
      
      className="absolute top-0 left-0 right-0 bottom-0 z-0
     backdrop-blur-sm bg-black/30 flex justify-center items-center "
    >
      <form
        className="relative bg-white text-neutral-500 rounded-lg flex flex-col justify-center
       text-center w-auto"
      >
        <h1 className="text-center text-3xl font-semibold text-neutral-600 mt-5 mb-2">
          {state === "Login" ? "Login" : "SingUp"}
        </h1>
        <p className="text-sm mb-10">
          {state === "Login" ? "Login" : "Singup"} to your account to continue
        </p>
        {state !== "Login" && (
          <div
            className="flex border-2 rounded-full p-2 mr-8 ml-8
         justify-center items-center gap-2  mb-2"
          >
            <img
              src={assets.profile_icon}
              alt="user icon"
              className="w-6 h-6 mr-2"
            />
            <input
              className="outline-none border-none text-sm
             text-gray-600"
              type="text"
              placeholder="Full Name"
              required
            />
          </div>
        )}
        <div
          className="flex border-2 rounded-full p-2 mr-8 ml-8
         justify-center items-center gap-2 mb-2"
        >
          <img
            src={assets.email_icon}
            alt="user icon"
            className="w-4 h-4 mr-2"
          />
          <input
            className="outline-none border-none text-sm
             text-gray-600"
            type="text"
            placeholder="Email"
            required
          />
        </div>
        <div
          className="flex border-2 rounded-full p-2 mr-8 ml-8
         justify-center items-center gap-2 mb-5 "
        >
          <img
            src={assets.lock_icon}
            alt="user icon"
            className="w-4 h-4 mr-2"
          />
          <input
            className="outline-none border-none text-sm
             text-gray-600"
            type="text"
            placeholder="password"
            required
          />
        </div>
        {state === "Login" && (
          <h1 className="mb-2 text-blue-500 cursor-pointer">
            forget password?
          </h1>
        )}
        <button
          className="bg-blue-500 text-white  font-semibold
         w-[200px] px-6 py-2.5 items-center rounded-full mb-4 ml-14
         hover:scale-105 shadow-2xl cursor-pointer 
         transition-all duration-700 text-center"
        >
          {state === "Login" ? "Login" : "Create account"}
        </button>
        <h1 className="mb-4 text">
          {" "}
          {state === "Login"
            ? "Don't have account ?"
            : "Already have account ?"}
          <span
            className="text-blue-500 cursor-pointer"
            onClick={() => setState(state === "Login" ? "Signup" : "Login")}
          >
            {state === "Login" ? "SingUp" : "Login"}
          </span>
        </h1>
        <img
          onClick={()=>actions.setShowLogin(false)}
          src={assets.cross_icon}
          alt="close icon"
          className="w-3 h-3 absolute top-3 right-3 cursor-pointer
         hover:scale-105 transition-all duration-700"
        />
      </form>
    </div>
  );
}

export default Login;
