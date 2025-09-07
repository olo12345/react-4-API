import { useState, useEffect } from "react";

function Pizza() {

    const [pizza, setPizza] = useState({})
    useEffect(() => {
        fetch('http://localhost:5000/api/pizzas/p001')
            .then(response => response.json())
            .then(data => setPizza(data))
            .catch(error => console.error('Error al realizar fetch de pizza del servidor:', error));
    }, [])

    return (
        <div className="mx-auto w-full text-center">
            <h1 className="capitalize text-5xl my-6">{pizza.name}</h1>
            <img className="mx-auto border-2 rounded-2xl mb-6" src={pizza.img} alt={pizza.name} />
            <p className="mb-3">{pizza.desc}</p>
            <p className="text-2 mb-3">Price: ${Number(pizza.price).toLocaleString("es-CL")}</p>
            <p className="mb-3">Ingredientes: {pizza.ingredients && pizza.ingredients.join(', ')}</p>
            <button className="bg-blue-500 hover:bg-blue-700 py-2 px-4 text-white mb-3">Agregar al carrito</button>
        </div>
    )
}

export default Pizza;