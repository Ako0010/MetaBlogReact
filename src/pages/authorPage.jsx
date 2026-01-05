import api from "../utils/axios";
import Navbarr from "../components/Navbar";
import { Card } from "flowbite-react";
import Footer from "../components/Footer";
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { useTokens } from "../stores/tokenStore";
import deleteIcon from "../assets/deletebutton.svg";
import { useAuthUtils } from "../utils/useAuthUtils";
import { useDarkmode } from "../stores/darkmodeStore";


const AuthorPage = () => {
  const { userId } = useParams();
  const { accessToken } = useTokens();
  const { authAxios } = useAuthUtils();
  const { isDarkmodeEnabled } = useDarkmode();


  const [blogs, setBlogs] = useState([]);
  const [visibleCount, setVisibleCount] = useState(10);


  const isMe = !userId || userId === "me";

  
  useEffect(() => {
    if (!accessToken) return;

    const endpoint = isMe
      ? "https://ilkinibadov.com/api/b/blogs/user/me"
      : `https://ilkinibadov.com/api/b/blogs/user/${userId}`;

    const loadBlogs = async () => {
  try {
    const response = await authAxios(endpoint);
    if (!response) return;         

    const data = response.data;
    const list = data?.blogs || data?.data?.blogs || data || [];
    setBlogs(Array.isArray(list) ? list : []);
    setVisibleCount(10);
  } catch (error) {
    console.error("Error loading blogs:", error);
  }
};

    loadBlogs();
  }, [userId, isMe, accessToken]);

  const handleDelete = async (id) => {
    try {
      const response = await api.delete(`blogs/${id}`, {
        headers: {
          Authorization: `Bearer ${accessToken}`,
        },
      });

      if (response.status !== 200) return;

      setBlogs((prev) => prev.filter((b) => b._id !== id));
    } catch (error) {
      console.error("Error deleting blog:", error);
    }
  };

  const handleLoadMore = () => {
    setVisibleCount((prev) => prev + 10);
  };

  const authorName =
    blogs?.[0]?.user?.email || "Author";

  const visibleBlogs = blogs.slice(0, visibleCount);
  const showLoadMore = blogs.length > 10 && visibleCount < blogs.length;

  return (
    <>
      <Navbarr />
      <div
        className={`w-full ${isDarkmodeEnabled ? "bg-[#181a2a]" : "bg-white"}`}
      >
        <div className="px-10 mx-16 py-12">
          <div
            className={`w-full rounded-lg py-12 text-center  work-sans-medium ${
              isDarkmodeEnabled
                ? "bg-[#242535] text-white"
                : "bg-gray-100 text-gray-800"
            }`}
          >
            {authorName}
          </div>
        </div>

        <div
          className={`max-w-7xl mx-24 px-2 ${
            isDarkmodeEnabled ? "bg-[#181a2a]" : "bg-white"
          }`}
        >
          <div className="grid grid-cols-3 gap-10">
            {visibleBlogs.map((blog) => (
              <div key={blog._id} className="relative max-w-98 mx-auto">
                {isMe && (
                  <button
                    type="button"
                    onClick={(e) => {
                      handleDelete(blog._id);
                    }}
                    className="absolute top-3 right-3 z-50"
                  >
                    <img
                      src={deleteIcon}
                      alt="delete"
                      className="w-9 h-9 cursor-pointer"
                    />
                  </button>
                )}

                <a href={`/details/${blog._id}`} >
                  <Card
                    className={`bg-white! border! border-gray-200! shadow-none! cursor-pointer h-130 flex flex-col
        ${isDarkmodeEnabled ? "bg-[#181a2a]! border-[#2A2B38]!" : ""}`}
                  >
                    <img
                      src={blog.image || null}
                      alt={blog.title}
                      className="w-97.5 h-60 mx-auto rounded-lg mb-2 object-cover"
                    />

                    <span className="inline-flex items-center w-fit rounded-sm border bg-[#4B6BFB0D] text-[#4B6BFB] border-[#4B6BFB0D] px-3 py-1 text-[14px] ml-2 font-medium work-sans-medium">
                      {blog.category}
                    </span>

                    <h5
                      className={`text-2xl tracking-tight text-gray-900 ml-2 mt-2 work-sans-semibold line-clamp-3 min-h-16
          ${isDarkmodeEnabled ? "text-white!" : ""}`}
                    >
                      {blog.title}
                    </h5>

                    <div className="flex items-center gap-5 ml-2 mt-3">
                      <span
                        className="text-[#97989F] work-sans-medium cursor-pointer"
                      >
                        {blog.user?.email}
                      </span>

                      <p className="text-[#97989F] work-sans-medium">
                        {blog.createdAt?.slice(0, 10)}
                      </p>
                    </div>
                  </Card>
                </a>
              </div>
            ))}
          </div>
          {showLoadMore && (
          <div>
            <button
              type="button"
              onClick={handleLoadMore}
              className={`flex justify-center items-center 
                       mt-10 mb-10 border border-[#696A754D] 
                       w-35 h-12 rounded-lg 
                       text-[#696A75] text-lg 
                       work-sans-medium mx-auto cursor-pointer
                       ${
                         isDarkmodeEnabled
                           ? "border-[#2A2B38]! text-[#CFCFD6]!"
                           : ""
                       }`}
            >
              Load More
            </button>
          </div>
          )}
        </div>
        <Footer />
      </div>
    </>
  );
};

export default AuthorPage;
