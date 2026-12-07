import { Link, Route, Switch } from 'wouter'
import CatalogPage from './pages/CatalogPage.jsx'
import PlannerPage from './pages/PlannerPage.jsx'
import CartPage from './pages/CartPage.jsx'
import { useCart } from './state/CartStore.jsx'

function Navigation() {
  const { cart } = useCart()
  const itemCount = cart.reduce((total, item) => total + item.quantity, 0)

  return <header className="site-header">
    <Link href="/" className="brand">CraftMate</Link>
    <nav aria-label="Main navigation">
      <Link href="/">Craft ideas</Link>
      <Link href="/planner">Craft planner</Link>
      <Link href="/cart">Materials cart ({itemCount})</Link>
    </nav>
  </header>
}

export default function App() {
  return <>
    <Navigation />
    <main className="page">
      <Switch>
        <Route path="/" component={CatalogPage} />
        <Route path="/planner" component={PlannerPage} />
        <Route path="/cart" component={CartPage} />
        <Route><h1>Page not found</h1></Route>
      </Switch>
    </main>
  </>
}
