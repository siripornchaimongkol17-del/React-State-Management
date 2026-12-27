import ProductList from './components/ProductList'
import CardlessWithdrawal from './components/CardlessWithdrawal'

function App() {
  return (
    <main className="min-h-screen bg-slate-100 p-8">
      <ProductList />
      <h1 className="text-2xl font-bold text-emerald-800 text-center">****************************************</h1>
      <CardlessWithdrawal />
    </main>
     
  )
}

export default App