import { useState } from "react";
import { api } from "../api/axios";
import type { Pokemon } from "../types/pokemon";


const Add = () => {

    const [pokemonname, setPokemonname] = useState("");
    const [type, setType] = useState("");
    const [image, setImage] = useState("");

    const handleSave= () => {
        api
            .post<Pokemon>("/pokemons", {
            name: pokemonname,
            image: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/1.png",
            type: "Elektrik"
        }).then(() => alert(pokemonname + " eklendi."));
    };
    return ( 
        <div className="flex justify-center">
            <fieldset className="fieldset bg-base-200 border-base-300 rounded-box w-xs border p-4">
        <legend className="fieldset-legend text-lg">Add Pokémon</legend>
        <div className="join flex flex-col gap-4">
            
            <input type="text" 
            className="input rounded-lg join-item" 
            placeholder="https://..."
            value={image} 
            onChange={(e) => setType(e.target.value)}/>
            
            <input type="text" 
            className="input rounded-lg join-item" 
            placeholder="Pokemon adı"
            value={pokemonname}
            onChange={(e) => setPokemonname(e.target.value)}/>

            <input type="text" 
            className="input rounded-lg join-item" 
            placeholder="Tür adı"
            value={type}
            onChange={(e) => setImage(e.target.value)}/>
            
            <button onClick={handleSave} className="btn btn-info join-item">Kaydet</button>
        </div>
    </fieldset>
        </div>
    );
};

export default Add;