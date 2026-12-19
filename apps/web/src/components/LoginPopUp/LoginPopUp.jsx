import React, { useContext, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { assets } from "../../assets/assets";
import { StoreContext } from "../../context/StoreContext";

const inputClass =
  "w-full rounded-lg border border-neutral-200 bg-neutral-50 px-4 py-3 text-sm text-neutral-900 outline-none transition placeholder:text-neutral-400 focus:border-brand-500 focus:bg-white focus:ring-2 focus:ring-brand-100";

const LoginPopUp = ({ setShowLogin }) => {
  const { url, setToken } = useContext(StoreContext);
  const navigate = useNavigate();
  const [currentState, setCurrentState] = useState("Sign Up");
  const [data, setData] = useState({
    name: "",
    email: "",
    password: "",
  });

  const handleChange = (event) => {
    const name = event.target.name;
    const value = event.target.value;

    setData((data) => ({
      ...data,
      [name]: value,
    }));
  };

  const onLogin = async (event) => {
    event.preventDefault();

    let newUrl = url;
    if (currentState === "Login") {
      newUrl += "/api/users/login";
    } else {
      newUrl += "/api/users/register";
    }

    try {
      const response = await axios.post(newUrl, data);
      if (response.data.success) {
        setToken(response.data.token);
        localStorage.setItem("token", response.data.token);
        setShowLogin(false);
        if (response.data.role === "admin") {
          navigate("/admin");
        }
      } else {
        alert(response.data.message);
      }
    } catch (error) {
      console.error("Error during login/register:", error);
      alert("An error occurred. Please try again.");
    }
  };

  return (
    <div className="fixed inset-0 z-[100] grid place-items-center bg-black/60 p-4 backdrop-blur-sm">
      <form
        onSubmit={onLogin}
        className="relative flex w-full max-w-md animate-fade-in flex-col gap-5 rounded-2xl bg-white p-8 shadow-2xl"
      >
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-bold text-neutral-900">{currentState}</h2>
          <button
            type="button"
            onClick={() => setShowLogin(false)}
            className="flex h-8 w-8 items-center justify-center rounded-full bg-neutral-100 transition hover:bg-neutral-200"
            aria-label="Close"
          >
            <img src={assets.cross_icon} alt="" className="h-3.5 w-3.5" />
          </button>
        </div>

        <div className="flex flex-col gap-4">
          {currentState === "Login" ? (
            <></>
          ) : (
            <input
              onChange={handleChange}
              value={data.name}
              type="text"
              name="name"
              placeholder="Your Name"
              className={inputClass}
              required
            />
          )}

          <input
            onChange={handleChange}
            value={data.email}
            name="email"
            type="email"
            placeholder="Your Email"
            className={inputClass}
            required
          />
          <input
            onChange={handleChange}
            value={data.password}
            name="password"
            type="password"
            placeholder="Your Password"
            className={inputClass}
            required
          />
        </div>

        <button
          type="submit"
          className="rounded-xl bg-brand-500 py-3 text-sm font-semibold text-white transition hover:bg-brand-600 active:scale-[0.98]"
        >
          {currentState === "Sign Up" ? "Create Account" : "Login"}
        </button>

        <label className="flex items-start gap-2.5 text-xs text-neutral-500">
          <input type="checkbox" required className="mt-0.5 accent-brand-500" />
          <span>Agree to the terms and conditions</span>
        </label>

        {currentState === "Login" ? (
          <p className="text-center text-sm text-neutral-500">
            Create a new account?{" "}
            <span
              onClick={() => setCurrentState("Sign Up")}
              className="cursor-pointer font-semibold text-brand-500 hover:text-brand-600"
            >
              Click Here
            </span>
          </p>
        ) : (
          <p className="text-center text-sm text-neutral-500">
            Already have an account?{" "}
            <span
              onClick={() => setCurrentState("Login")}
              className="cursor-pointer font-semibold text-brand-500 hover:text-brand-600"
            >
              Login Here
            </span>
          </p>
        )}
      </form>
    </div>
  );
};

export default LoginPopUp;
