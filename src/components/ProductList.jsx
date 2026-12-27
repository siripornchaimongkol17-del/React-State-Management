import ProductCard from './ProductCard'

function ProductList() {
  return (
    <div className="max-w-5xl mx-auto">

      <h1 className="text-3xl font-bold text-center mb-8">
        Refresh Cafe
      </h1>

      <div className="grid gap-6 md:grid-cols-3">

        <ProductCard name="Caramel Latte" price={85} />

        <ProductCard name="Matcha Latte" price={95} />

        <ProductCard name="Butter Croissant" price={75} />

      </div>
    </div>
  )
}

export default ProductList