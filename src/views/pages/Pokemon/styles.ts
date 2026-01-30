import styled from "styled-components";

export const Content = styled.div`
  width: 100%;
`;

export const Title = styled.h1``;

export const Header = styled.div`
  width: 100%;
  display: flex;
  flex-direction: row;
  justify-content: space-between;
`;

export const Button = styled.button<{ bgColor: string }>`
  width: 150px;
  height: 30px;
  background-color: ${({ bgColor }) => bgColor};
  cursor: pointer;
`;

export const List = styled.div`
  width: 100%;
  display: flex;
  flex-direction: column;
`;

export const ListItem = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
`;

export const ListItemName = styled.p``;
