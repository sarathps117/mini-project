import { useSelector, useDispatch } from "react-redux";
import { addToCart } from "../../redux/cartSlice";

const UserPanel = () => {
  const products = useSelector(state => state.products);
  const dispatch = useDispatch();

  return (
    <div>
      <h2>User Panel</h2>
      <ul>
        {products.map((p, idx) => (
          <li key={idx}>
            {p.name} - ${p.price} (Stock: {p.stock})
            <button onClick={() => dispatch(addToCart(p))}>Add to Cart</button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default UserPanel;