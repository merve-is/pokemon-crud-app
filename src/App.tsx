import { useState } from "react";
import List from "./pages/List";
import Add from "./pages/Add";
import Delete from "./pages/Delete";
import Update from "./pages/Update";

export type Page = "list" | "add" | "delete" | "update";

const App = () => {

  const [page, setPage] = useState<Page>("list");
  const [pokemonId, setPokemonId] = useState<string>("");
  return (
    <div className="bg-zinc-900 min-h-screen">
      {/* Navbar */}
      <div className="navbar bg-zinc-800 shadow-sm">
        <div className="flex-1">
          <a className="btn btn-ghost text-2xl">Pokémon</a>
        </div>
        <div className="flex-none">
          <ul className="menu menu-horizontal px-1 ">
            <li>
              <button className="text-lg opacity-80" onClick={() => setPage("list")}>List</button>
            </li>
            <li>
              <button className="text-lg opacity-80" onClick={() => setPage("add")}>Add</button>
            </li>
            <li>
              <button className="text-lg opacity-80" onClick={() => setPage("delete")}>Delete</button>
            </li>
            <li>
              <button className="text-lg opacity-80" onClick={() => setPage("update")}>Update</button>
            </li>
          </ul>
        </div>
      </div>

      {page === "list" && <List setPage={setPage} setPokemonId={setPokemonId} />}
      {page === "add" && <Add />}
      {page === "delete" && <Delete pokemonId={pokemonId} setPage={setPage}/>}
      {page === "update" && <Update pokemonId={pokemonId}/>}
    </div>
  )
}

export default App