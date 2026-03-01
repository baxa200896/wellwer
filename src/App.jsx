import { useState } from 'react'
import Header from './components/Header'
import ProductCatalog from './components/ProductCatalog'
import ProductDetail from './components/ProductDetail'
import Footer from './components/Footer'

export default function App() {
  const [selectedProduct, setSelectedProduct] = useState(null)

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <div className="w-full bg-white">
        <div className="max-w-[1200px] mx-auto">
          <Header onLogoClick={() => setSelectedProduct(null)} />
        </div>
      </div>

      <main className="flex-1">
        <div className="max-w-[1200px] mx-auto bg-white my-4">
          {selectedProduct
            ? <ProductDetail product={selectedProduct} onBack={() => setSelectedProduct(null)} />
            : <ProductCatalog onSelect={setSelectedProduct} />
          }
        </div>
      </main>

      <div className="w-full bg-white">
        <div className="max-w-[1200px] mx-auto">
          <Footer />
        </div>
      </div>
    </div>
  )
}