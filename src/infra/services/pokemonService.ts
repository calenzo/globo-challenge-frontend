export const pokemonService = () => {
  const getPokemons = () => {
    return fetch(`${import.meta.env.VITE_BACKEND_URL}/pokemon`).then(
      (response) => response.json(),
    );
  };

  return {
    getPokemons,
  };
};
