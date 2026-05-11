import AllCards from "../components/AllCards";
import Footer from "../components/Footer";
import GetStarted from "../components/GetStarted";
import Hero from "../components/hero";
import Navbar from "../components/navbar";
import Pricing from "../components/Pricing";

const Home = () => {
    return (
        <div>
            <Navbar></Navbar>

            <div className="px-30">
                <Hero></Hero>
                <AllCards></AllCards>
            </div>
            <GetStarted></GetStarted>
            <Pricing></Pricing>
            <Footer></Footer>
        </div>
    );

};

export default Home;