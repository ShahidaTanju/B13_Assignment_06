import { useEffect, useState } from "react";


const ToolsCard = () => {

    const [tools, setTools] = useState([]);

    useEffect(() => {
        fetch('/cards.json')
            .then(res => res.json())
            .then(data => setTools(data));
    }, []);

    console.log(tools);

    return (
        <div className="mx-w-7xl mx-auto px-6 py-20">
            <div className="grid grid-cols-1 lg:grid-cols-3 md:grid-cols-2 justify-center gap-8">
                {
                    tools.map((tool, index) => (
                        <div key={index} className="card bg-base-100 card-md shadow-sm border border-gray-500 p-8 rounded-2xl">
                            <div>
                                <h2 className="card-title text-lg">{tool.name}</h2>
                                <div className="flex gap-2 mt-2">
                                    <span className="badge badge-outline text-xs">{tool.period}</span>
                                    <span className={`badge text-xs ${tool.tagtype === "popular" ? "badge-primary" : tool.tagtype === "best" ? "badge-secondary" : "badge-accent"
                                        }`}>{tool.tag}</span>
                                </div>
                            </div>
                            <p className="text-sm opacity-60 mt-3">{tool.description}</p>
                            <div className="mt-4">
                                <span className="text-3xl font-bold">${tool.price}</span>
                                <span className="text-sm opacity-50 ml-2"> / {tool.period}</span>
                            </div>
                            <div>
                                {tool.features?.map((features, index) => (
                                    <p key={index}>{features}</p>
                                ))}
                            </div>
                            <div className="justify-end card-actions mt-6">
                                <button className="btn btn-primary w-full">Buy Now</button>
                            </div>
                        </div>
                    ))
                }
            </div>
        </div>
    );
};

export default ToolsCard;