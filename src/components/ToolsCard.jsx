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
        <div className="grid grid-cols-3 justify-center gap-6">
            {
                tools.map(tool => (
                    <div className="card w-96 bg-base-100 card-md shadow-sm">
                        <h2 className="card-title">{tool.name}</h2>
                        <p>{tool.description}</p>
                        <p>{tool.price}</p>
                        <p>{tool.period}</p>
                        <p>{tool.tagType}</p>
                        <p>{tool.features}</p>
                        <p>{tool.icon}</p>
                        <div className="justify-end card-actions">
                            <button className="btn btn-primary">Buy Now</button>
                        </div>
                    </div>
                ))
            }
        </div>
    );
};

export default ToolsCard;