import { use, useState } from 'react';
import styled from 'styled-components';

function ProductCard ({nome, preco, image}) {
    const [adicionadoAoCarrinho, setAdcionadoAoCarrinho] = useState(false);

    const Card = styled.div`
        width: 250px;
        border-radius: 10px;
        box-shadow: 0px 0px 5px black;
        margin: 20px;
    `;

    const Image = styled.img`
        width: 100%;
        height: 250px;
        border-radius: 10px 10px 0px 0px;
    `;

    const Nome = styled.h2`
        margin: 10px;
    `;

    const Preco = styled.p`
        margin-inline: 20px;
    `;

    const Button = styled.button`
        width: 100%;
        border-radius: 0px 0px 10px 10px;
        background-color: ${(!adicionadoAoCarrinho) ? '#5cbf22ff' : 'gray'};
        text-align: center;
        border: none;
        padding: 5px;

        &:hover {
            background-color: ${(!adicionadoAoCarrinho) ? '#72EB2D' : 'gray'};
        }
    `;

    const adicionarAoCarrinho = () => {
        (!adicionadoAoCarrinho) ? setAdcionadoAoCarrinho(true) : setAdcionadoAoCarrinho(false);
    }

    return (
        <Card>
            <Image src={image} alt="Imagem do produto"/>
            <Nome>{nome}</Nome>
            <Preco>Preço: {preco}</Preco>
            <Button onClick={adicionarAoCarrinho}>Adicionar ao carrinho</Button>
        </Card>
    )
};

export default ProductCard;