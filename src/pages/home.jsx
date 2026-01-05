import Navbarr from "../components/Navbar";
import { Cardd } from "../components/Card";
import Footer from "../components/Footer";
import { useDarkmode } from "../stores/darkmodeStore";
import { useParams,useLocation } from "react-router-dom";
import { useSearchStore } from "../stores/searchStores";



const Home = () => {

  const { isDarkmodeEnabled } = useDarkmode();
  const { category } = useParams();
  const {searchTerm} = useSearchStore();
  return (
<div className={isDarkmodeEnabled ? "dark bg-[#181a2a] min-h-screen" : "bg-white min-h-screen"}>
      <Navbarr />
      <Cardd category={category} searchTerm={searchTerm} />
      <Footer/>
    </div>
  )
}
export default Home