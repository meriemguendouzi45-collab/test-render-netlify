import "./App.css";
import Products from "./components/Products";
import AddProduct from "./components/AddProduct";

function App() {
  return (
    <div style={{ textAlign: "center" }}>
      <h1>🛍 My Shop</h1>
      <AddProduct />
      <Products />
    </div>
  );
}

export default App;