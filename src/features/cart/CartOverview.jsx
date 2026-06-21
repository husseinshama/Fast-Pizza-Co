import { useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { getItemQuantity, getTotalPrice } from "./cartSlice";
import formatCurrency from "../../utils/helpers";

function CartOverview() {
  const totalQuantity = useSelector(getItemQuantity);
  const totalPrice = useSelector(getTotalPrice);

  if (!totalQuantity) return null;
  return (
    <div className="bg-stone-800 text-stone-200 text-sm uppercase px-4 py-4 flex items-center justify-between md:text-base sm:px-6">
      <p className="text-stone-300 space-x-4 sm:space-x-6">
        <span>{totalQuantity} PIZZAS</span>
        <span>{formatCurrency(totalPrice)}</span>
      </p>
      <Link to="/Cart">Open cart &rarr;</Link>
    </div>
  );
}

export default CartOverview;
