import AllCards from "../components/AllCards";
import GetStarted from "../components/GetStarted";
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
            <GetStarted></GetStarted>
        </div>
    );

};

export default Home;