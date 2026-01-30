/* eslint-disable react-hooks/exhaustive-deps */
import { useEffect, useState } from "react";

import { pokemonService } from "../../../infra/services";

import * as Styled from "./styles";

export const Pokemon = () => {
  const { getPokemons } = pokemonService();

  const [list, setList] = useState([]);

  const handleCreatePok = () => {};

  const handleEditPok = () => {};

  const handleDeletePok = () => {};

  const fetchPokemons = async () => {
    const { items } = await getPokemons();
    return items;
  };

  useEffect(() => {
    fetchPokemons().then(setList);
  }, []);

  return (
    <Styled.Content>
      <Styled.Header>
        <Styled.Title>Pokemons</Styled.Title>

        <Styled.Button bgColor="#009dff" onClick={handleCreatePok}>
          Criar
        </Styled.Button>
      </Styled.Header>

      <Styled.List>
        {list.map(({ name }) => (
          <Styled.ListItem>
            <Styled.ListItemName>{name}</Styled.ListItemName>

            <Styled.Button bgColor="#acff82" onClick={handleEditPok}>
              Editar
            </Styled.Button>
            <Styled.Button bgColor="#ff8b8b" onClick={handleDeletePok}>
              Exclur
            </Styled.Button>
          </Styled.ListItem>
        ))}
      </Styled.List>
    </Styled.Content>
  );
};
