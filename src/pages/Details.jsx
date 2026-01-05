import { useEffect, useState } from "react";
import { useParams ,Link} from "react-router-dom";
import Navbarr from "../components/Navbar";
import Footer from "../components/Footer";
import { useDarkmode } from "../stores/darkmodeStore";
import api from "../utils/axios";


const Details = () => {
  const [blog, setBlog] = useState(null);
  const { id } = useParams();
  const { isDarkmodeEnabled } = useDarkmode();
 

useEffect(() => {
  if (!id) return;

  let cancelled = false;
  setBlog(undefined); 

  (async () => {
    try {
      const { data } = await api.get("blogs/blog/" + id);
      if (!cancelled) setBlog(data);
    } catch {
      if (!cancelled) setBlog(null);
    }
  })();

  return () => { cancelled = true; };
}, [id]);




   return (
    <div className={`min-h-screen w-full ${isDarkmodeEnabled ? "bg-[#181a2a]" : "bg-white"}`}>
      <Navbarr />

      <div className="max-w-4xl mx-auto px-6 pt-14 pb-20">
        <span className="inline-flex items-center w-fit rounded-sm border bg-[#4B6BFB] text-white border-[#4B6BFB] px-3 py-1 text-[14px] work-sans-medium">
          {blog?.category}
        </span>

        <h1
          className={`text-4xl work-sans-semibold mt-4 ${
            isDarkmodeEnabled ? "text-white" : "text-[#181A2A]"
          }`}
        >
          {blog?.title}
        </h1>

        <div className="flex items-center gap-6 mt-4 text-[#97989F] work-sans-medium">
         {blog?.user && (
          <Link to={`/authorpage/${blog.user._id}`}>
          {blog.user.email}
        </Link>
    )}

          <span>{blog?.createdAt?.slice(0, 10)}</span>
        </div>

        <img
          src={blog?.image}
          alt={blog?.title}
          className="w-full h-105 object-cover rounded-xl mt-10"
        />

        <div
          className={`mt-12 text-lg source-serif-4-regular space-y-6 ${
            isDarkmodeEnabled ? "text-[#BABABF]" : "text-gray-700"
          }`}
        >
          {(blog?.description || "").split("\n").map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default Details;
