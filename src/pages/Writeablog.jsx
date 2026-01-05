import api from "../utils/axios";
import Navbarr from "../components/Navbar";
import Footer from "../components/Footer";
import { useEffect, useState } from "react";
import { useAuthUtils } from "../utils/useAuthUtils";
import { useDarkmode } from "../stores/darkmodeStore";
import { useNavigate } from "react-router-dom";

const Writeablog = () => {
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("");

  const [title, setTitle] = useState("");
  const [image, setImage] = useState("");
  const [description, setDescription] = useState("");
  const { authAxios } = useAuthUtils();
  const {isDarkmodeEnabled} = useDarkmode()
  const navigate = useNavigate()

  useEffect(() => {
    api.get("blogs/categories")
      .then((response) => {
        setCategories(response.data);
      })
      .catch((error) => {
        console.error("Error fetching categories:", error);
      });
  }, []);


const handleSubmit = async () => {
  const payload = {
    title,
    description,
    category: selectedCategory,
    image,
  };

  const {data} = await authAxios(
    "https://ilkinibadov.com/api/b/blogs",
    payload
  );

  if (!data) {
    alert("Something went wrong");
    return;
  }

  alert("Blog has been successfully added");
  navigate("/");

  setTitle("");
  setDescription("");
  setImage("");
  setSelectedCategory("");
};



return (
 <div className={`${isDarkmodeEnabled ? "bg-[#181a2a]" : "bg-white"} min-h-screen `}>
    <Navbarr loginBtn={false} />

    <div
      className={`min-h-screen flex items-start justify-center ${
        isDarkmodeEnabled ? "bg-[#181a2a]" : "bg-white " 
      }`}
    >
      <div className="w-full max-w-3xl px-16 pt-24">
        <h1
          className={`text-center text-4xl sen-bold ${
            isDarkmodeEnabled ? "text-white" : "text-gray-800"
          }`}
        >
          Write a new blog
        </h1>

        <div className="mt-24 space-y-6">
          <input
            type="text"
            placeholder="Add title for blog"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className={`w-full h-18 inter border px-6 outline-none ${
              isDarkmodeEnabled
                ? "bg-[#242535] border-[#2A2B38] text-white placeholder:text-[#A1A1AA]"
                : "bg-white border-gray-300 text-[#232536] placeholder:text-[#232536]"
            }`}
          />

          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className={`w-full h-18 inter border px-5 outline-none ${
              isDarkmodeEnabled
                ? "bg-[#242535] border-[#2A2B38] text-white"
                : "bg-white border-gray-300 text-[#232536]"
            }`}
          >
            <option value="" disabled>
              Select category
            </option>
            {categories.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>

          <input
            type="text"
            placeholder="Add thumbnail image"
            value={image}
            onChange={(e) => setImage(e.target.value)}
            className={`w-full h-18 inter border px-6 outline-none ${
              isDarkmodeEnabled
                ? "bg-[#242535] border-[#2A2B38] text-white placeholder:text-[#A1A1AA]"
                : "bg-white border-gray-300 text-[#232536] placeholder:text-[#232536]"
            }`}
          />

          <textarea
            placeholder="Add blog body"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className={`w-full h-100 inter border px-6 pt-4 pb-3 outline-none resize-none leading-normal ${
              isDarkmodeEnabled
                ? "bg-[#242535] border-[#2A2B38] text-white placeholder:text-[#A1A1AA] focus:border-[#4B6BFB]"
                : "bg-white border-gray-300 text-[#232536] placeholder:text-[#232536] focus:border-gray-400"
            }`}
          />

          <button
            onClick={handleSubmit}
            type="button"
            className="w-full h-18 bg-[#FFD050] text-2xl text-gray-900 sen-bold border border-gray-300 cursor-pointer mt-6"
          >
            Submit
          </button>
        </div>
      </div>
    </div>

    <Footer />
  </div>
);
}
export default Writeablog;
