import { Link } from "react-router-dom";
import SearchOrder from "../features/order/SearchOrder";
import Username from "../features/user/Username";

function Header() {
  return (
    <header className="  bg-yellow-400 uppercase px-4 py-3 border-b-2 sm:px-6 border-stone-200 flex items-center justify-between ">
      <h1>
        <Link to="/" className="tracking-[2px] pb-1 inline-block">
          Fast pizza co.
        </Link>
      </h1>
      <SearchOrder />
      <Username />
    </header>
  );
}

export default Header;
