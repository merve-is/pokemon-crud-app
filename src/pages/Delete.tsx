import { useEffect, useState } from "react";
import type { Pokemon } from "../types/pokemon";
import { api } from "../api/axios";
import type { Page } from "../App";

type Props = {
    pokemonId: string;
    setPage: (page: Page) => void;
}
const Delete = ({pokemonId, setPage}: Props) => {
    const [pokemon, setPokemon] = useState<Pokemon>();

    useEffect(() => {
        api
            .get<Pokemon>(`/pokemons/${pokemonId}`)
            .then((res) => setPokemon(res.data));
    }, [pokemonId]);

    const handleDelete = () => {
        api
        .delete(`/pokemons/${pokemonId}`)
        .then(() => alert("Silindi"))
        .catch((err) => alert(err));
    };
    
  return (
    <div role="alert" className="alert alert-info">
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" className="h-6 w-6 shrink-0 stroke-current">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
        </svg>
        <span>{pokemon?.name + " silinecek emin misiniz?"}</span>

        <div>
            <button 
            className="btn btn-sm"
            onClick={() => setPage("list")}
            >
                Vazgeç
            </button>
            <button className="btn btn-sm" onClick={handleDelete}>Sil</button>
        </div>
    </div>
  );
};

export default Delete;