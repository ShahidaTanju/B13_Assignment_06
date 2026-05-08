

const Navbar = () => {
    return (
        <div className="flex items-center justify-between px-8 py-5 shadow-sm">
            <div>
                <h1 className="text-3xl font-bold text-[#4f39f6] px-15">DigiTools</h1>
            </div>
            <ul className="hidden md:flex gap-5 text-gray-600 font-medium">
                <li className="hover:text-indigo-600 cursor-pointer">Products</li>
                <li className="hover:text-indigo-600 cursor-pointer">Features</li>
                <li className="hover:text-indigo-600 cursor-pointer">Pricing</li>
                <li className="hover:text-indigo-600 cursor-pointer">Testimonials</li>
                <li className="hover:text-indigo-600 cursor-pointer">FAQ</li>
            </ul>
            <div className="flex gap-4 items-center">
                <div className="relative items-center justify-between">
                    <i className="fa-solid fa-cart-shopping text-xl"></i>
                </div>
                <button className="text-gray-600 hover:text-indigo-600">Login</button>
                <button className="bg-[#4f39f6] text-white px-4 py-2 rounded-full hover:bg-indigo-700">Get Started</button>
            </div>
        </div>
    );
};

export default Navbar;