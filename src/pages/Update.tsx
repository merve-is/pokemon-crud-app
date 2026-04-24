import { useEffect, useState } from "react";
import { api } from "../api/axios";
import type { Pokemon } from "../types/pokemon";

export type Props = {
    pokemonId: string;
}
const Update = ({ pokemonId }: Props) => {

        const [pokemon, setPokemon] = useState<Pokemon>();
    
        useEffect(() => {

            if (!pokemonId) return;
            api
            .get<Pokemon>(`/pokemons/${pokemonId}`)
            .then((res) => setPokemon(res.data))
            .catch((err) => alert(err));
        }, [pokemonId]);
        
        const handleSave = () => {
            if (!pokemonId) return;
        api
        .put<Pokemon>(`/pokemons/${pokemonId}`, pokemon)
        .then((res) => {
            alert(res.data.name + " Kaydedildi")
        })    
        .catch((err) => alert(err));
    };

    return (
        <div className="flex justify-center">
            <fieldset className="fieldset bg-base-200 border-base-300 rounded-box w-xs border p-4">
            <legend className="fieldset-legend text-lg">Güncelleme</legend>
            
            <input type="text" className="input" placeholder="https://..."
                value={pokemon?.image}
                onChange={(e) => setPokemon({...pokemon!, image: e.target.value} as Pokemon)} />

            <input type="text" className="input" placeholder="Pokemon adı"
                value={pokemon?.name || ""}
                onChange={(e) => setPokemon({...pokemon!, name: e.target.value} as Pokemon)} />

            <input type="text" className="input" placeholder="Pokemon türü"
                value={pokemon?.type}
                onChange={(e) => setPokemon({...pokemon!, type: e.target.value} as Pokemon)} />

            <button onClick={handleSave} className="btn btn-primary">Kaydet</button>
        </fieldset>
        </div>
        );
}

export default Update;