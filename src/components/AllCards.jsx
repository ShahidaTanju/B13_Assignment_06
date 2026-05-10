import ToolsCard from "./toolsCard";

const AllCards = () => {
    return (
        <div className="mt-40">
            {/* static content */}
            <div className="text-center mb-5 space-y-4">
                <h1 className=" text-4xl font-bold">Premium Digital Tools</h1>
                <p>Choose from our curated collection of premium digital products designed
                    <br /> to boost your productivity and creativity.</p>
            </div>
            <div className="text-center space-x-4">
                <button className="btn px-5 py-2 bg-indigo-600 rounded-4xl text-white">Products</button>
                <button className="btn px-5 py-2 rounded-4xl ">Cart</button>
            </div>
            {/* dynamic content */}
            <div>
                <ToolsCard></ToolsCard>
            </div>
        </div>
    );
};

export default AllCards;