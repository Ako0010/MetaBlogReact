import footerlogo1 from "../assets/footerlogo1.svg"
import footerlogo2 from "../assets/footerlogo2.svg"
import footerlogolight1 from "../assets/footerlogolight1.svg"
import footerlogolight2 from "../assets/footerlogolight2.svg"
import js2023dark from "../assets/js2023dark.svg"
import js2023light from "../assets/js2023light.svg"
import {useEffect,useState} from "react"
import { useDarkmode } from "../stores/darkmodeStore";
import { Link } from "react-router-dom"
import api from "../utils/axios"

const Footer = () => {
  const { isDarkmodeEnabled } = useDarkmode();
  const [categories, setCategories] = useState([]);

   useEffect(() => {
    (async () => {
      try {
        const { data } = await api.get("/blogs/categories"); 
        setCategories(data);
      } catch (error) {
        console.error("Error fetching categories:", error);
      }
    })();
  }, []);

  return (
    <footer className={`mt-26 ${isDarkmodeEnabled ? "bg-[#141624]" : "bg-[#F6F6F7]"}`}>
      <div className="max-w-400 mx-14 ">
        <div className="py-12 flex flex-row items-start justify-between gap-10">
          <div className="max-w-xl">
            <h3 className={`text-sm plus-jakarta-sans-semibold ${isDarkmodeEnabled ? "text-white" : "text-gray-900"}`}>About</h3>
            <p className="mt-4 text-sm plus-jakarta-sans-regular text-[#696A75] leading-6 w-60">
Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam
            </p>

            <div className="mt-6 text-sm text-gray-700 space-y-1">
              <p>
                <span className={`plus-jakarta-sans-semibold ${isDarkmodeEnabled ? "text-white" : "text-gray-900"}`}>Email :</span>  <span className={"text-[#97989F] plus-jakarta-sans-regular"}>info@jstemplate.net</span>
              </p>
              <p>
                <span className={`plus-jakarta-sans-semibold ${isDarkmodeEnabled ? "text-white" : "text-gray-900"}`}>Phone :</span>  <span className={"text-[#97989F] plus-jakarta-sans-regular"}>880 123 456 789</span>
              </p>
            </div>
          </div>

          <div className="flex gap-28">
            <div>
              <h3 className={`text-sm plus-jakarta-sans-semibold ${isDarkmodeEnabled ? "text-white" : "text-gray-900"}`}>Quick Link</h3>
              <ul className="mt-4 work-sans-regular space-y-2 text-sm text-gray-500">
                <li>Home</li>
                <li>Write a Blog</li>
                <li>My Blogs</li>
                <li>Contact</li>
              </ul>
            </div>

            <div>
              <h3 className={`text-sm plus-jakarta-sans-semibold ${isDarkmodeEnabled ? "text-white" : "text-gray-900"}`}>Category</h3>
             <ul className="mt-4 space-y-2 plus-jakarta-sans-regular text-sm text-gray-500">
            <li>
              <Link to="/" className="hover:underline">All</Link>
           </li>

      {categories.map((cat) => (
        <li key={cat}>
        <Link to={`/category/${cat}`} className="hover:underline">
            {cat}
        </Link>
        </li>
     ))}
  </ul>

            </div>
          </div>
        </div>

        <div className={`h-px ${isDarkmodeEnabled ? "bg-gray-800" : "bg-gray-200"} -mx-14`} />

        <div className="py-5 flex flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 border-gray-300 flex items-center justify-center font-semibold text-gray-900">
               <img src={isDarkmodeEnabled ? footerlogolight1 : footerlogo1} alt="Logo" className="w-[64.5]"/>
            </div>
            <div className="text-sm text-gray-500">
              <div className="font-semibold text-gray-900 leading-5">
                <img src={isDarkmodeEnabled ? footerlogolight2 : footerlogo2} alt="Logo" className="w-[55.5]"/>
                </div>
              <div className={`plus-jakarta-sans-regular text-[#3B3C4A] leading-5 py-2`}>
                <img src={isDarkmodeEnabled ? js2023dark : js2023light} alt="JS Template" />
              </div>
            </div>
          </div>

          <div className={`flex items-center text-sm plus-jakarta-sans-regular ${isDarkmodeEnabled ? "text-[#BABABF]" : "text-[#3B3C4A]"}`}>
          <div className="flex items-center divide-x divide-gray-300">
          <a href="#" className="px-4">
            Terms of Use
          </a>
          <a href="#" className="px-4">
            Privacy Policy
          </a>
          <a href="#" className="px-4 ">
            Cookie Policy
          </a>
           </div>
          </div>
        </div>
      </div>
    </footer>
  );
};


export default Footer;
