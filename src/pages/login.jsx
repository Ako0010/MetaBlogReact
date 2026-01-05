import axios from "axios";
import { useState } from "react";
import Navbarr from "../components/Navbar";
import Footer from "../components/Footer";
import { useTokens } from "../stores/tokenStore";
import { useDarkmode } from "../stores/darkmodeStore";

const Login = () => {
  const { setAccessToken, setRefreshToken } = useTokens();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const {isDarkmodeEnabled} = useDarkmode()

const handleLogin = async () => {
  try {
    const response = await axios.post(
      "https://ilkinibadov.com/api/b/auth/login",
      { email, password },
      {
        headers: {
          "Content-Type": "application/json",
        },
      }
    );

    const data = response.data;
    console.log(data);
    setAccessToken(data.accessToken);
    setRefreshToken(data.refreshToken);

    if (data.accessToken && data.refreshToken) {
      alert("Login successful!");
      window.location.href = "/";
    }
  } catch (error) {
    console.error(error);
  }
};


  return (
    <div className={`${isDarkmodeEnabled ? "bg-[#181a2a]" : "bg-white"} min-h-screen `}>
      <Navbarr loginBtn={false} />

      <div className={`min-h-screen flex items-start justify-center ${
        isDarkmodeEnabled ? "bg-[#181a2a]" : "bg-white " 
      } `}>
        <div className="w-full max-w-3xl px-16 pt-24">
          <h1 className={`text-center text-4xl sen-bold ${
            isDarkmodeEnabled ? "text-white" : "text-gray-800"
          }`}>
            Login
          </h1>

          <div className="mt-24 space-y-6">
            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className={`w-full h-18 inter border px-6 placeholder:text-[#232536] outline-none focus:border-gray-400 ${`w-full h-18 inter border px-6 outline-none ${
              isDarkmodeEnabled
                ? "bg-[#242535] border-[#2A2B38] text-white placeholder:text-[#A1A1AA]"
                : "bg-white border-gray-300 text-[#232536] placeholder:text-[#232536]"
            }`}`}
            />

            <input
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className={`w-full h-18 inter border px-6 placeholder:text-[#232536] outline-none focus:border-gray-400 ${`w-full h-18 inter border px-6 outline-none ${
              isDarkmodeEnabled
                ? "bg-[#242535] border-[#2A2B38] text-white placeholder:text-[#A1A1AA]"
                : "bg-white border-gray-300 text-[#232536] placeholder:text-[#232536]"
            }`}`}
            />

            <a
              className="text-[#4B6BFB] cursor-pointer"
              onClick={() => {
                window.location.href = "/register";
              }}
            >
              Don’t have an account?
            </a>

            <button
              type="button"
              onClick={handleLogin}
              className="w-full h-18 bg-[#FFD050] text-2xl text-gray-900 sen-bold border border-gray-300 cursor-pointer mt-6"
            >
              Login
            </button>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default Login;
