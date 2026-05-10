import AllCards from "../components/AllCards";
import Hero from "../components/hero";
import Navbar from "../components/navbar";

const Home = () => {
    return (
        <div>
            <Navbar></Navbar>
            <Hero></Hero>
            <AllCards></AllCards>
        </div>
    );

};

export default Home;