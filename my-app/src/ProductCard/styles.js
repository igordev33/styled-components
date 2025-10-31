import styled from 'styled-components';

export const Card = styled.div`
    width: 250px;
    border-radius: 10px;
    box-shadow: 0px 0px 5px black;
    margin: 20px;
`;

export const Image = styled.img`
    width: 100%;
    height: 250px;
    border-radius: 10px 10px 0px 0px;
`;

export const Nome = styled.h2`
    margin: 10px;
`;

export const Preco = styled.p`
    margin-inline: 20px;
`;

export const Button = styled.button`
    width: 100%;
    border-radius: 0px 0px 10px 10px;
    background-color: ${({$adicionadoAoCarrinho}) => !$adicionadoAoCarrinho ? "#198754" : "#6c757d"};;
    text-align: center;
    border: none;
    padding: 5px;

    &:hover {
        background-color: ${({$adicionadoAoCarrinho}) => !$adicionadoAoCarrinho ? "#1da164" : "#6c757d"};
    }
`;