import React, { useEffect, useState } from 'react';
 
function PokemonListAPI() {
  const [pokemons, setPokemons] = useState([]);
 
  useEffect(() => {
    const loadPokemons = async () => {
      try {
        const response = await fetch('https://pokeapi.co/api/v2/pokemon?limit=500');
        const data = await response.json();
        const detailedPokemons = await Promise.all(
          data.results.map(async (pokemon) => {
            const res = await fetch(pokemon.url);
            return res.json();
          })
        );
 
        setPokemons(detailedPokemons);
      } catch (error) {
        console.error("Erreur API :", error);
      }
    };
 
    loadPokemons();
  }, []);
 
  return (
<div>
<h2>Pokémon avec détails</h2>
 
      <div style={{ display: "flex", flexWrap: "wrap", gap: "20px" }}>
        {pokemons.map((p) => (
<div key={p.id} style={{ border: "1px solid #141414", padding: "10px", width: "150px" }}>
<img
              src={p.sprites.front_default}
              alt={p.name}
              style={{ width: '120px', height: '120px' }}
            />
<h3>{p.name}</h3>
 
            <p><strong>Type :</strong></p>
<ul>
              {p.types.map((t) => (
<li key={t.type.name}>{t.type.name}</li>
              ))}
</ul>
 
            <p><strong>Taille :</strong> {p.height}</p>
<p><strong>Poids :</strong> {p.weight}</p>
</div>
        ))}
</div>
</div>
  );
}
 
export default PokemonListAPI;
