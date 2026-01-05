
import { Routes, Route } from 'react-router-dom';
import Home from '../pages/home';
import Login from '../pages/login';
import Register from '../pages/register';
import NotFound from '../pages/Notfound';
import Writeablog from '../pages/Writeablog';
import Details from '../pages/Details';
import Authorpage from '../pages/authorPage';
import Search from "../pages/Search";
import { useTokens } from '../stores/tokenStore';



const Navigator = () => {
    const { accessToken } = useTokens();

  return (
        <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/category/:category" element={<Home />} />
            {accessToken ? "" : <Route path="/login" element={<Login />} />}
            {accessToken ? "" : <Route path="/register" element={<Register />} />}
            <Route path="/details/:id" element={<Details />} />
            <Route path="/search/:term" element={<Search />} />
            {!accessToken ? "" : <Route path="/writeablog" element={<Writeablog />} />}
            {!accessToken ? "" : <Route path="/authorpage/me" element={<Authorpage />} />}
            {!accessToken ? "" : <Route path="/authorpage/:userId" element={<Authorpage />} />}


            <Route path="*" element={<NotFound />} />
        </Routes>
    )
}

export default Navigator