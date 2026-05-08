

const Hero = () => {
    return (

        <div>
            <div className="grid md:grid-cols-2 items-center px-23 py-30 gap-10">

                <div>
                    <button
                        className="text-indigo-500 text-sm mb-3 border border-indigo-300 bg-indigo-200 px-2 py-1 rounded-full ">New:
                        AI-Powered Tools Available</button>
                    <h1 className="text-4xl md:text-5xl font-bold text-gray-800 leading-tight mb-4">Supercharge Your <br />
                        Digital Workflow</h1>
                    <p className="text-gray-600 mb-6 text-sm">Access premium AI tools, design assets, templates, and productivity
                        <br />
                        software—all in one place. Start creating faster today. <br />
                        Explore Products
                    </p>
                    <div className="gap-6 flex">
                        <button className="bg-indigo-600 text-white px-6 py-3 rounded-full hover:bg-indigo-700">Explore
                            Products</button>
                        <div>
                            <button
                                className=" text-indigo-600 px-6 py-3 rounded-full border border-indigo-600 hover:bg-indigo-700"><i
                                    className="fa-solid fa-play"></i>Watch
                                Demo</button>
                        </div>
                    </div>
                </div>
                <div className="flex justify-center">
                    <img className="w-80 h-90" src="/src/assets/banner.png" alt="" />
                </div>
            </div>
            {/* stats part */}
            <section className="bg-[#4f39f6] text-white py-10 px-8">
                <div className="grid grid-cols-1 md:grid-cols-3 text-center gap-6">
                    <div className="border-r border-white">
                        <h2 className="text-4xl font-bold">50K+</h2>
                        <p className="text-sm mt-1">Active Users</p>
                    </div>
                    <div className="border-r border-white">
                        <h2 className="text-4xl font-bold">200+</h2>
                        <p className="text-sm mt-1">Premium Tools</p>
                    </div>
                    <div>
                        <h2 className="text-4xl font-bold">4.9</h2>
                        <p className="text-sm mt-1">Rating</p>
                    </div>
                </div>
            </section>
        </div>

    );
};

export default Hero;