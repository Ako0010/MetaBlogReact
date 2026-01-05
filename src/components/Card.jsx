import api from "../utils/axios";
import { Card } from "flowbite-react";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useDarkmode } from "../stores/darkmodeStore";

export function Cardd({category,searchTerm = ""}) {
  const { isDarkmodeEnabled } = useDarkmode();
  const [blogs, setBlogs] = useState([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  const trimmed = searchTerm.trim();
  const isSearching = trimmed.length >= 3;

const fetchBlogs = async (pageToFetch) => {
    let url = `/blogs?page=${pageToFetch}`;

    if (category) url += `&category=${category}`;

    if (isSearching) {
      url += `&search=${trimmed.toLowerCase()}`;
    }

    try {
      const { data } = await api.get(url);

    setTotalPages(data.totalPages || 1);

    setBlogs((prev) => 
      pageToFetch === 1
        ? data.blogs || [] 
        : [...prev, ...(data.blogs || [])]
    );

    } catch (error) {
      console.error("Error fetching blogs:", error);
    }
  };

  useEffect(() => {
    setPage(1);
    setBlogs([]);
    fetchBlogs(1);
  }, [category, trimmed]);

  if (!blogs.length) return null;

  const showFeatured = !category && !isSearching;
  const featuredBlog = showFeatured ? blogs[0] : null;
  const gridBlogs = showFeatured ? blogs.slice(1) : blogs;

  const handleLoadMore = () => {
    if (page >= totalPages) return;
    const nextPage = page + 1;
    setPage(nextPage);
    fetchBlogs(nextPage);
  };


  return (
    <>
      {showFeatured && featuredBlog && (
      <div className="px-9 mx-16 py-12">
        <div className="relative w-full h-120 overflow-hidden rounded-xl">
          <Link
            to={`/details/${featuredBlog._id}`}
            className="absolute inset-0 z-10"
          />

          <img
            src={featuredBlog.image}
            alt={featuredBlog.title}
            className="absolute inset-0 w-full h-full object-cover"
          />

          <div className="absolute inset-0 bg-linear-to-r from-black/50 via-black/40 to-black/10" />

          <div className="relative flex h-full items-end">
            <div className="max-w-4xl px-10 pb-10">
              <span className="inline-flex items-center rounded-sm bg-[#4B6BFB] text-white px-3 py-1 text-[14px] work-sans-medium">
                {featuredBlog.category}
              </span>

              <h1 className="mt-4 -ml-1 text-[40px] text-white work-sans-semibold">
                {featuredBlog.title}
              </h1>

              <p className="mt-4 text-1xl text-white/80 flex items-center gap-3">
                <Link
                  to={`/authorpage/${featuredBlog.user?._id}`}
                  className="relative z-30 work-sans-medium text-white/80 hover:underline"
                >
                  {featuredBlog.user?.email}
                </Link>

                <span className="mx-2"> </span>
                <span className="work-sans-medium">
                  {featuredBlog.createdAt?.slice(0, 10)}
                </span>
              </p>
            </div>
          </div>
        </div>
      </div>
      )}

      <div
        className={`max-w-7xl mx-24 px-2 ${
          isDarkmodeEnabled ? "bg-[#181a2a]" : "bg-white"
        }`}
      >
        <div className="grid grid-cols-3 gap-10">
          {gridBlogs.map((blog) => (
          <div key={blog._id} className="relative max-w-98 mx-auto">
          <div className="absolute inset-0 z-10 cursor-pointer pointer-events-auto" onClick={() => (window.location = `/details/${blog._id}`)}/>

        <Card
            className={`pointer-events-none
           bg-white! border! border-gray-200! 
            shadow-none!
            h-130 flex flex-col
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
                className={`text-2xl text-gray-900 
            ml-2 mt-2 work-sans-semibold
            line-clamp-3 min-h-16
            ${isDarkmodeEnabled ? "text-white!" : ""}`}
              >
                {blog.title}
              </h5>
              

              <div className="mt-auto flex items-center gap-5 ml-2 pb-4">
                <span
                  className="relative z-20 cursor-pointer pointer-events-auto text-[#97989F] work-sans-medium hover:underline"
                  onClick={() => 
                    {
                      window.location = `/authorpage/${blog.user?._id}`

                    }}
                >
                  {blog.user?.email}
                </span>

                <p className="text-[#97989F] work-sans-medium">
                  {blog.createdAt?.slice(0, 10)}
                </p>
              </div>
          </Card>
            </div>

          ))}
        </div>

        <div>
          {page < totalPages && (
            <button
              onClick={handleLoadMore}
              className={`flex justify-center items-center 
        mt-10 mb-10 border border-[#696A754D] 
        w-35 h-12 rounded-lg 
        text-[#696A75] text-lg 
        work-sans-medium mx-auto cursor-pointer
        ${isDarkmodeEnabled ? "border-[#2A2B38]! text-[#CFCFD6]!" : ""}`}
            >
              Load More
            </button>
          )}
        </div>
      </div>
    </>
  );
}
