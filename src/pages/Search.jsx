import Navbarr from "../components/Navbar";
import Footer from "../components/Footer";
import { useDarkmode } from "../stores/darkmodeStore";
import { Cardd } from "../components/Card";
import { useParams } from "react-router-dom";

const Search = () => {
  const { isDarkmodeEnabled } = useDarkmode();
  const { term } = useParams();

  return (
    <div className={isDarkmodeEnabled ? "dark bg-[#181a2a] min-h-screen" : "bg-white min-h-screen"}>
      <Navbarr />
      <Cardd searchTerm={term || ""} />
      <Footer />
    </div>
  );
};

export default Search;
