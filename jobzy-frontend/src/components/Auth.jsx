import { useState } from "react";
import { Navigate, replace, useNavigate } from "react-router-dom";
import Cookies from "js-cookie";
import { Eye, EyeOff, Mail, Lock, User } from "lucide-react";

const Auth = ({ isTrue = false }) => {
  const navigate = useNavigate();
  const token = Cookies.get("token");
  const user = Cookies.get("user") ? JSON.parse(Cookies.get("user")) : null;

  // 🔐 Immediate redirect if JWT exists
  if (token && user?.role === "admin") {
    return <Navigate to="/admin" replace />;
  }

  if (token && user?.role === "user") {
    return <Navigate to="/jobs" replace />;
  }

  const [isSignup, setIsSignup] = useState(isTrue);
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [error, setError] = useState("");

  const passwordRegex = /^(?=.*[A-Z])(?=.*\d).{6,}$/;

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (isSignup) {
      if (!passwordRegex.test(formData.password)) {
        return setError(
          "Password must contain at least one capital letter and one number"
        );
      }
    }
    if (isSignup && formData.password !== formData.confirmPassword) {
      return setError("Passwords do not match");
    }

    try {
      const url = isSignup
        ? "http://localhost:4000/auth/signup"
        : "http://localhost:4000/auth/login";

      const payload = isSignup
        ? {
            name: formData.name,
            email: formData.email,
            password: formData.password,
          }
        : {
            email: formData.email,
            password: formData.password,
          };

      const response = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Authentication failed");
      }

      if (!isSignup) {
        Cookies.set("token", data.token, {
          expires: 30,
          path: "/",
        });
        Cookies.set("user", JSON.stringify(data.user), { expires: 1 });

        if (data.user.role === "admin") {
          navigate("/admin", { replace: true });
        } else {
          navigate("/jobs", { replace: true });
        }
      } else {
        setIsSignup(false);
      }
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-white md:bg-gray-100">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-md bg-white px-8 py-10 rounded-lg md:shadow space-y-6"
      >
        <h1 className="text-2xl font-bold text-center text-gray-800">JOBYZ</h1>

        {isSignup && (
          <div className="relative">
            <User className="absolute left-3 top-3 text-gray-400" size={18} />
            <input
              name="name"
              placeholder="Name"
              onChange={handleChange}
              className="w-full pl-10 p-2 border border-gray-300 rounded focus:ring-2 focus:ring-black outline-none text-gray-800"
              required
            />
          </div>
        )}

        <div className="relative">
          <Mail className="absolute left-3 top-3 text-gray-400" size={18} />
          <input
            name="email"
            type="email"
            placeholder="Email"
            onChange={handleChange}
            className="w-full pl-10 p-2 border border-gray-300 rounded focus:ring-2 focus:ring-black outline-none text-gray-800"
            required
          />
        </div>

        <div className="relative">
          <Lock className="absolute left-3 top-3 text-gray-400" size={18} />
          <input
            name="password"
            type={showPassword ? "text" : "password"}
            placeholder="Password"
            onChange={handleChange}
            className="w-full pl-10 pr-10 p-2 border border-gray-300 rounded focus:ring-2 focus:ring-black outline-none text-gray-800"
            required
          />
          <span
            className="absolute right-3 top-3 cursor-pointer text-gray-500"
            onClick={() => setShowPassword(!showPassword)}
          >
            {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
          </span>
        </div>

        {isSignup && (
          <input
            name="confirmPassword"
            type="password"
            placeholder="Confirm Password"
            onChange={handleChange}
            className="w-full p-2 border border-gray-300 rounded focus:ring-2 focus:ring-black outline-none text-gray-800"
            required
          />
        )}

        {error && <p className="text-red-500 text-sm">{error}</p>}

        <button className="w-full bg-black text-white py-2 rounded font-semibold hover:opacity-90 transition">
          {isSignup ? "Sign Up" : "Login"}
        </button>

        <p
          className="text-center text-sm cursor-pointer text-gray-600"
          onClick={() => setIsSignup(!isSignup)}
        >
          {isSignup
            ? "Already have an account? Login"
            : "Don’t have an account? Sign up"}
        </p>
      </form>
    </div>
  );
};

export default Auth;
