import { useState } from 'react'
import './App.css'
import MyButton from './components/MyButton'
import ProductList from './components/ProductList'
import ShoppingList from './components/shoppingList'

function App() {

  

  // const listItems = products.map(product =>

  //   <li key={product.id}>

  //     {product.title}

  //   </li>

  // );

  const [count, setCount] = useState(0);

  function handleClick() {

    setCount(count + 1);

  }

  return (

    <>

      <h2>Produtos ShoppingList</h2>

      <ShoppingList />

      <h2>Produtos ProductList</h2>
      <ProductList />

      <h2>Atualizando juntos</h2>
      <MyButton count={count} onClick={handleClick} />
      <MyButton count={count} onClick={handleClick} />

    </>

  )

}

export default App