import { useState } from 'react'



function App() {
   const [cartCount, setCartCount] = useState(0);
  return (
    <BrowserRouter>
      <Layout cartCount={cartCount}> 
        ...
      </Layout>   

    </BrowserRouter>

  );
}

export default App
