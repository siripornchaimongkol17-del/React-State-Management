import { useState } from 'react'

function ProductCard({ name, price }) {
  const [quantity, setQuantity] = useState(1)
  const total = quantity * price
  const serviceCharge = total * 0.1
  const handleIncrease = () =>  setQuantity(prev => prev + 1);
  const handleDecrease = () => {if (quantity > 1) setQuantity(prev => prev - 1);
}

  return (
    <div className="bg-white rounded-xl shadow p-6">

      <h2 className="text-xl font-bold">
        {name}
      </h2>

      <p className="text-slate-500 mt-1">
        ฿{price.toFixed(2)} / unit
      </p>

      {/* Quantity Selector */}
      <div className="flex items-center justify-between my-6">

        <span>Quantity</span>

        <div className="flex items-center gap-4">

          <button  className="bg-slate-200 rounded-lg w-10 h-10 disabled:opacity-40 disabled:cursor-not-allowed" onClick={handleDecrease} 
          disabled={quantity <= 1}>
            -
          </button>

          <span className="font-bold">
            {quantity}
          </span>

          <button  className="bg-slate-200 rounded-lg w-10 h-10 disabled:opacity-40disabled:cursor-not-allowed" onClick={handleIncrease}>
            +
          </button>

        </div>
      </div>

      {/* Total Price */}
      <div className="border-t pt-4 flex justify-between">

        <span className="font-semibold">
          Total
        </span>

        <span className="text-xl font-bold text-green-600">
          ฿{total.toFixed(2)}
        </span>

        <span className="text-lg font-bold text-green-600">
          ค่าบริการ฿{serviceCharge.toFixed(2)}
        </span>

      </div>
    </div>
  )
}

export default ProductCard