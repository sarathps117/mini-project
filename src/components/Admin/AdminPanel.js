import { useState } from "react";
import { useDispatch } from "react-redux";
import { addProduct } from "../../redux/productSlice";

const AdminPanel = () => {
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [stock, setStock] = useState("");
  const dispatch = useDispatch();

  const handleAdd = () => {
    if (!name || !price || !stock) {
      alert("Fill all fields");
      return;
    }
    dispatch(addProduct({ name, price: Number(price), stock: Number(stock) }));
    alert("Product added");
    setName(""); setPrice(""); setStock("");
  };

  return (
    <div>
      <h2>Admin Panel</h2>
      <input placeholder="Name" value={name} onChange={e => setName(e.target.value)} />
      <input type="number" placeholder="Price" value={price} onChange={e => setPrice(e.target.value)} />
      <input type="number" placeholder="Stock" value={stock} onChange={e => setStock(e.target.value)} />
      <button onClick={handleAdd}>Add Product</button>
    </div>
  );
};

export default AdminPanel;