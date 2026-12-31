"use client";

import { useState } from "react";
import Login from "../../components/Login";
import Register from "../../components/Register";
import { useRouter } from "next/navigation";

import { useAuth } from "../../context/AuthContext";
import { loginUser, signupUser } from "../../lib/api/client";
const AuthPage = () => {
  const [isLogin, setIsLogin] = useState(true);
  const { login } = useAuth();
  const router = useRouter();

  const handleLogin = async (form) => {
    try {
      const data = await loginUser(form);
      if (data.success === true) {
        login(data.user, data.token); // updates context + localStorage in one shot
        router.back(); // go back to the page they came from (e.g. the news article)
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleRegister = async (form) => {
    try {
      await signupUser(form);
    //   toast.success("Registration successful");
      setIsLogin(true);
    } catch (err) {
      console.error(err);
      // toast.error(err.response?.data?.message || "Registration failed");
    }
  };

  return (
    <div className=" bg-gray-100 flex flex-col justify-center">
      {isLogin ? (
        <Login onLogin={handleLogin} />
      ) : (
        <Register onRegister={handleRegister} />
      )}
      <div className="text-center mt-4">
        <button
          onClick={() => setIsLogin(!isLogin)}
          className="text-blue-600 underline"
        >
          {isLogin ? "Don't have an account? Register" : "Already have an account? Login"}
        </button>
      </div>
    </div>
  );
};

export default AuthPage;
