import { useEffect, useState } from "react";
import type { Pokemon } from "../types/pokemon";
import { api } from "../api/axios";
import type { Page } from "../App";

type Props = {
    setPage: (page: Page) => void;
    setPokemonId : (setPokemonId: string) => void;
}
const List = ({ setPage, setPokemonId }: Props) => {

    const [pokemons, setPokemons] = useState<Pokemon[]>([]);

    useEffect(() => {
            api
                .get<Pokemon[]>("/pokemons")
                .then((res) => setPokemons(res.data));
        }, []);

    return (
        <ul className="flex flex-wrap p-8 gap-4">
            {pokemons.map((pokemon) => (
                <li className="card flex flex-col justify-center shadow-lg hover:scale-95 transition w-60 bg-indigo-950" key={pokemon.id}>
                    <div>
                        <img className="size-48 mx-auto object-contain drop-shadow-lg rounded-box" src={pokemon.image}/>
                        <div className=" flex justify-center text-2xl font-semibold">{pokemon.name}</div>
                        <div className="flex justify-center text-md font-semibold opacity-80">{pokemon.type}</div>
                    </div>
                    <div className="flex justify-center gap-2 p-2">
                        <button className="btn btn-error w-23.5" onClick={() => {
                            setPage("delete");
                            setPokemonId(pokemon.id);
                        }}>
                            Sil
                        </button>
                        <button className="btn btn-info" onClick={() => {
                            setPage("update");
                            setPokemonId(pokemon.id);
                        }}>
                            Güncelle
                        </button>
                    </div>
                    
                </li>
            ))}
        </ul>
    
    
  );
};

export default List;