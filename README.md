# CraftMate React Assessment

Minimal frontend project for the React assessment criteria. It demonstrates a Vite React app, three routes, React hooks and controlled form inputs, a component receiving props, JSON consumption, shared cart state, and array-based cart CRUD.

## Run

```bash
npm install
npm run dev
```

## Assessment scope

- `src/main.jsx`: React entry point.
- `src/pages/CatalogPage.jsx`: `useEffect` and Axios load `public/data/products.json`.
- `src/pages/PlannerPage.jsx`: `useState` and controlled form fields.
- `src/components/ProductCard.jsx`: reusable component receiving props.
- `src/state/CartStore.jsx`: shared cart state; add, update, and remove use immutable array updates.
- `src/App.jsx`: three Wouter routes.

The cart demonstrates Create (add a product), Read (display cart), Update (change quantity), and Delete (remove a product). Cart data is frontend state for this assessment.
