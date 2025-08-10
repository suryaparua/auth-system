import React, { useState } from "react";
import { signup, login } from "../services/authService";

export default function Header() {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleAuth = async (e) => {
    e.preventDefault();
    try {
      if (isLogin) {
        const res = await login(email, password);
        alert("Login successful!");
        localStorage.setItem("token", res.data.token);
      } else {
        await signup(email, password);
        alert("Signup successful!");
        setIsLogin(true);
      }
    } catch (err) {
      alert(err.response?.data?.msg || "Error occurred");
    }
  };

  return (
    <div className="min-h-screen bg-teal-700 flex items-center justify-center px-4">
      <div className="max-w-md w-full bg-white rounded shadow-lg p-8">
        <h2 className="text-2xl font-semibold mb-6 text-gray-800">
          {isLogin ? "Login" : "Signup"}
        </h2>
        <form className="flex flex-col gap-4" onSubmit={handleAuth}>
          <input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="border border-gray-300 rounded px-4 py-2"
          />
          <input
            type="password"
            placeholder={isLogin ? "Enter your password" : "Create a password"}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="border border-gray-300 rounded px-4 py-2"
          />
          <button type="submit" className="mt-2 bg-teal-700 text-white py-2 rounded">
            {isLogin ? "Login" : "Signup"}
          </button>
        </form>
        <p className="mt-4 text-sm text-gray-600">
          {isLogin ? "Don't have an account?" : "Already have an account?"}{" "}
          <span
            className="text-teal-700 font-semibold cursor-pointer hover:underline"
            onClick={() => setIsLogin(!isLogin)}
          >
            {isLogin ? "Signup" : "Login"}
          </span>
        </p>
      </div>
    </div>
  );
}
