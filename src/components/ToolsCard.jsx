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
        <div>

        </div>
    );
};

export default ToolsCard;