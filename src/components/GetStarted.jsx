
const GetStarted = () => {
    return (
        <div className="bg-cyan-50 mt-10">
            {/* get started section */}
            <section className="max-w-7xl mx-auto px-6 py-20 border-t border-cyan-100">
                <div className="text-center">
                    <h2 className="text-4xl font-bold">Get Started In 3 Steps</h2>
                    <p className="text-gray-400 mt-3 text-sm">Start using premium digital tools in minutes, not hours.</p>
                </div>
                {/* steps */}
                <div className="grid grid-cols-3 mt-10">
                    <div className="card w-96 bg-base-100 card-md shadow-sm pt-3">
                        <div className="w-10 h-10 rounded-full bg-indigo-600 text-white text-sm font-semibold flex justify-center items-center mx-auto absolute top-6 left-80 shadow-lg">01</div>
                        <div className="card-body">
                            <div className="w-20 h-20 rounded-full bg-gray-300 border border-purple-200 flex items-center justify-center absolute left-40 top-15">
                                <img src="/src/assets/user.png" alt="" />
                            </div>
                            <h2 className="card-title pt-30 text-3xl justify-center items-center">Create Account</h2>
                            <p className="text-sm text-gray-600 pb-10">Sign up in seconds, no setup required to get started</p>
                        </div>
                    </div>
                    <div className="card w-96 bg-base-100 card-md shadow-sm pt-3">
                        <div className="w-10 h-10 rounded-full bg-indigo-600 text-white text-sm font-semibold flex justify-center items-center mx-auto absolute top-6 left-80 shadow-lg">02</div>
                        <div className="card-body">
                            <div className="w-20 h-20 rounded-full bg-gray-300 border border-purple-200 flex items-center justify-center absolute left-40 top-15">
                                <img src="/src/assets/package.png" alt="" />
                            </div>
                            <h2 className="card-title pt-30 text-3xl justify-center items-center">Choose Products</h2>
                            <p className="text-sm text-gray-600 pb-10">Browse our catalog and select tools that fit your needs</p>
                        </div>
                    </div>
                    <div className="card w-96 bg-base-100 card-md shadow-sm pt-3">
                        <div className="w-10 h-10 rounded-full bg-indigo-600 text-white text-sm font-semibold flex justify-center items-center mx-auto absolute top-6 left-80 shadow-lg">03</div>
                        <div className="card-body">
                            <div className="w-20 h-20 rounded-full bg-gray-300 border border-purple-200 flex items-center justify-center absolute left-40 top-15">
                                <img src="/src/assets/rocket.png" alt="" />
                            </div>
                            <h2 className="card-title pt-30 text-3xl justify-center items-center">Start Creating</h2>
                            <p className="text-sm text-gray-600 pb-10">Download and start using premium tools immediately.</p>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default GetStarted;