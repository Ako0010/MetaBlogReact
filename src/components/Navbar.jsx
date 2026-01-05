import { useTokens } from "../stores/tokenStore"
import { useDarkmode } from "../stores/darkmodeStore"
import Logo from "../assets/Logo.svg"
import LogoDark from "../assets/darkModelogo.svg"
import search from "../assets/search.svg"
import darkmodeoff from "../assets/darkmodeoff.svg"
import darkmodeon from "../assets/darkmodeon.svg"
import { Link,useNavigate ,useLocation} from "react-router-dom"
import { useState,useEffect } from "react"
import { useSearchStore } from "../stores/searchStores"


const Navbarr = ({loginBtn = true}) => {

  const { accessToken } = useTokens();
  const [goWriteClick, setGoWriteClick] = useState(false);
  const [goAuthorClick, setGoAuthorClick] = useState(false);

  const {isDarkmodeEnabled,toggleDarkmode} = useDarkmode()
  
  const location = useLocation();
  const navigate = useNavigate();
  const {searchTerm,setSearchTerm} = useSearchStore()



  const goWrite = () => {
    setGoWriteClick(true);
  };

  useEffect(() => {
    if (!goWriteClick) return;

    if (accessToken) {
      window.location.href = "/writeablog";
    } else {
      window.location.href = "/login";
    }

    setGoWriteClick(false);
  }, [goWriteClick, accessToken]);



  const goAuthor = () => {
    setGoAuthorClick(true);
  };

  useEffect(() => {
    if (!goAuthorClick) return;
    if (accessToken) {
      window.location.href = "/authorpage/me";
    } else {
      window.location.href = "/login";
    }

    setGoAuthorClick(false);
  }, [goAuthorClick, accessToken]);


useEffect(() => {
  const v = (searchTerm || "").trim();
  if (v.length < 3) return;

  const target = `/search/${v}`;
  if (location.pathname !== target) {
    navigate(target);
  }
}, [searchTerm, location.pathname, navigate]);



  return (
    <div>
        <nav className={`w-full ${isDarkmodeEnabled ? "bg-[#181a2a]" : "bg-white"}`}>
            <div className="max-w-[360] mx-14 flex items-center py-6 ">
            <img src={isDarkmodeEnabled ? LogoDark : Logo} alt="Logo" onClick={() => window.location.href = "/"} className="w-[64.5] cursor-pointer"/>
            <div className={`absolute left-1/2 -translate-x-1/2 flex gap-10 work-sans-regular ${isDarkmodeEnabled ? "text-white" : "text-[#3B3C4A]"}`}>
                <a onClick={() => window.location.href = "/"} className="cursor-pointer">Home</a>
                <a onClick={goWrite} className="cursor-pointer">Write a Blog</a>
                <a onClick={goAuthor} className="cursor-pointer">My Blogs</a>
                <a className="cursor-pointer">Contact</a>
            </div>
            <div className={`relative ml-210 w-48.5`}>
                  <button>
                    <img src={search} alt="Search" className={`cursor-pointer absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4`} />
                  </button>
                <input type="text" placeholder="Search"  value={searchTerm}  onChange={(e) => setSearchTerm(e.target.value)} className={`${isDarkmodeEnabled ? "bg-[#242535] text-white" : "bg-gray-100 text-gray-600"} inter w-full h-11 rounded-md px-4 py-2 `}/>
                <button  onClick={toggleDarkmode}>
                  <img src={isDarkmodeEnabled ? darkmodeon : darkmodeoff}className="cursor-pointer absolute right-3 -mt-5.25 translate-x-2/1 " />
                </button>
                <Link to="/login">
                {!accessToken && loginBtn && <button id="loginBtn" className={`cursor-pointer absolute right-18 mt-1 translate-x-4/1 w-17 h-9 rounded-sm ${isDarkmodeEnabled ? "bg-white text-black!" : "bg-[#141624] text-white"} work-sans-regular text-white`}>Sign In</button>}
                </Link>
                
            </div>
         </div>
        </nav>
    </div>
  )
}

export default Navbarr