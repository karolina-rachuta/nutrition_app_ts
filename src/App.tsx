import { useEffect, useState } from "react";
import "./App.css";

type Product = {
    nutrientName: string;
    nutrientNumber: number;
    unitName: string;
};
function App() {
    const [dataApi, setDataApi] = useState<Product[]>([]);
    const [product, setProduct] = useState("");
    useEffect(() => {
        getData();
    }, []);

    async function getData() {
        const api = "https://api.nal.usda.gov/fdc/v1/food/";
        // const response = await fetch(`${api}${12195}?api_key=${import.meta.env.VITE_API_KEY}`)
        //const response = await fetch(`https://api.nal.usda.gov/fdc/v1/foods/list?api_key=${import.meta.env.VITE_API_KEY}`)
        const response = await fetch(
            `https://api.nal.usda.gov/fdc/v1/foods/search?api_key=${import.meta.env.VITE_API_KEY}&query=Cheddar%20Cheese`,
        );
        console.log(response);
        const data = await response.json();
        setDataApi(data.foods[0].foodNutrients);
        console.log(data.foods[0].foodNutrients);
    }

    return (
        <>
            <h1>NUTRITION APP</h1>
            <input
                type="text"
                placeholder="product"
                value={product}
                onChange={(e) => setProduct(e.target.value)}
            />
            <button
                onClick={getData}
                onKeyDown={(e) => {
                    if (e.key === "Enter") {
                        getData();
                    }
                }}
            >
                click
            </button>
            <ul>
                {dataApi.map((item, index) => (
                    <li key={index}>
                        {" "}
                        {item?.nutrientName} - {item?.nutrientNumber}{" "}
                        {item?.unitName.toLowerCase()}
                    </li>
                ))}
            </ul>
        </>
    );
}

export default App;
