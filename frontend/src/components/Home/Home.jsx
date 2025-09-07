import Header from "./Header";
import CardPizza from "./CardPizza";
// import {pizzas} from "../../assets/pizzas.js";
import { useEffect, useState } from "react";

function Home() {

    const [pizzas, setPizzas] = useState([])

    useEffect(() => {
        fetch('http://localhost:5000/api/pizzas')
            .then(response => response.json())
            .then(data => setPizzas(data))
            .catch(error => console.error('Error al realizar fetch de pizzas del servidor:', error));
    }, [])

    const RenderPizzas = () => {
        return pizzas.map(pizza => (
            <CardPizza
                name={pizza.name}
                img={pizza.img}
                price={pizza.price}
                ingredients={pizza.ingredients}
                key={pizza.id}
            />
        ))
    }

    return (
        <div className="mx-auto w-full">
            <Header />
            <div className="gallery">
            <RenderPizzas />
            </div>

        </div>
    );
}

export default Home;