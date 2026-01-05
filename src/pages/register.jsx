import axios from "axios";
import { useState } from "react";
import Navbarr from "../components/Navbar";
import Footer from "../components/Footer";
import { useDarkmode } from "../stores/darkmodeStore";


const Register = () => {
  const {isDarkmodeEnabled} = useDarkmode()
  const [form, setForm] = useState({
    firstname: "",
    lastname: "",
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setForm((p) => ({ ...p, [e.target.name]: e.target.value }));
  };


const handleRegister = async () => {
  try {
    const response = await axios.post(
      "https://ilkinibadov.com/api/b/auth/register",
      form,
      {
        headers: {
          "Content-Type": "application/json",
        },
      }
    );

    const data = response.data;
    console.log(data);

    window.location.href = "/login";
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
            Register
          </h1>

          <div className="mt-24 space-y-6">
            <input
              type="text"
              name="firstname"
              value={form.firstname}
              onChange={handleChange}
              placeholder="Enter your first name"
             className={`w-full h-18 inter border px-6 placeholder:text-[#232536] outline-none focus:border-gray-400 ${`w-full h-18 inter border px-6 outline-none ${
              isDarkmodeEnabled
                ? "bg-[#242535] border-[#2A2B38] text-white placeholder:text-[#A1A1AA]"
                : "bg-white border-gray-300 text-[#232536] placeholder:text-[#232536]"
            }`}`}
            />

            <input
              type="text"
              name="lastname"
              value={form.lastname}
              onChange={handleChange}
              placeholder="Enter your last name"
              className={`w-full h-18 inter border px-6 placeholder:text-[#232536] outline-none focus:border-gray-400 ${`w-full h-18 inter border px-6 outline-none ${
              isDarkmodeEnabled
                ? "bg-[#242535] border-[#2A2B38] text-white placeholder:text-[#A1A1AA]"
                : "bg-white border-gray-300 text-[#232536] placeholder:text-[#232536]"
            }`}`}
            />

            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              placeholder="Enter your email"
              className={`w-full h-18 inter border px-6 placeholder:text-[#232536] outline-none focus:border-gray-400 ${`w-full h-18 inter border px-6 outline-none ${
              isDarkmodeEnabled
                ? "bg-[#242535] border-[#2A2B38] text-white placeholder:text-[#A1A1AA]"
                : "bg-white border-gray-300 text-[#232536] placeholder:text-[#232536]"
            }`}`}
            />

            <input
              type="password"
              name="password"
              value={form.password}
              onChange={handleChange}
              placeholder="Enter your password"
              className={`w-full h-18 inter border px-6 placeholder:text-[#232536] outline-none focus:border-gray-400 ${`w-full h-18 inter border px-6 outline-none ${
              isDarkmodeEnabled
                ? "bg-[#242535] border-[#2A2B38] text-white placeholder:text-[#A1A1AA]"
                : "bg-white border-gray-300 text-[#232536] placeholder:text-[#232536]"
            }`}`}
            />

            <a
              className="text-[#4B6BFB] cursor-pointer"
              onClick={() => {
                window.location.href = "/login";
              }}
            >
              Already have an account?
            </a>

            <button
              type="button"
              onClick={handleRegister}
              className="w-full h-18 bg-[#FFD050] text-gray-900 text-2xl sen-bold border border-gray-300 cursor-pointer mt-6"
            >
              Register
            </button>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default Register;
