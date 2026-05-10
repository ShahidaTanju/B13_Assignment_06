import AllCards from "../components/AllCards";
import Hero from "../components/hero";
import Navbar from "../components/navbar";

const Home = () => {
    return (
        <div>
            <Navbar></Navbar>

            <div className="px-30">
                <Hero></Hero>
                <AllCards></AllCards>
            </div>
        </div>
    );

};

export default Home;