import ProductCard from "./ProductCard"
import styled from 'styled-components';

function App() {

  const Title = styled.h1`
    text-align: center;
  `;

  const ListaDeProdutos = styled.div`
    display: flex;
    justify-content: center;

    @media (max-width: 768px) {
      flex-direction: column;
      align-items: center;
    }
  `;

  return (
    <>
      <Title>Lista de produtos</Title>
      <ListaDeProdutos>
        <ProductCard 
        nome={'Calça Jeans'} 
        preco={`R$200,00`} 
        image={'https://images.pexels.com/photos/17503375/pexels-photo-17503375.jpeg?cs=srgb&dl=pexels-dmitriy-steinke-559643503-17503375.jpg&fm=jpg'} />

        <ProductCard
        nome={'Blusa Decotada'}
        preco={'R$120,00'}
        image={"https://images.pexels.com/photos/2050291/pexels-photo-2050291.jpeg"} />

        <ProductCard
        nome={'Short Jeans'}
        preco={'R$180,00'}
        image={'https://images.pexels.com/photos/8095649/pexels-photo-8095649.jpeg'}
        />
      </ListaDeProdutos>
    </>
  )
}

export default App
