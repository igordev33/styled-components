import { useState } from 'react';
import { Card, Image, Nome, Preco, Button } from './styles';

function ProductCard ({nome, preco, image}) {
    const [adicionadoAoCarrinho, setAdcionadoAoCarrinho] = useState(false);

    const adicionarAoCarrinho = () => {
        (!adicionadoAoCarrinho) ? setAdcionadoAoCarrinho(true) : setAdcionadoAoCarrinho(false);
    }

    return (
        <Card>
            <Image src={image} alt="Imagem do produto"/>
            <Nome>{nome}</Nome>
            <Preco>Preço: {preco}</Preco>
            <Button 
                onClick={adicionarAoCarrinho}
                $adicionadoAoCarrinho = {adicionadoAoCarrinho}
            >Adicionar ao carrinho</Button>
        </Card>
    )
};

export default ProductCard;