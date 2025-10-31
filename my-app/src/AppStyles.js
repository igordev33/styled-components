import styled from 'styled-components';

export const Title = styled.h1`
    text-align: center;
  `;

export const ListaDeProdutos = styled.div`
    display: flex;
    justify-content: center;

    @media (max-width: 768px) {
        flex-direction: column;
        align-items: center;
    }
`;