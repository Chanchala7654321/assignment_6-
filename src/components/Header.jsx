

import SearchBar from "./SearchBar";
import "./Header.css";

function Header({ cartCount, search, setSearch }) {
  return (
    <header className="header">

      <h1>Shop</h1>

      <SearchBar
        search={search}
        setSearch={setSearch}
      />

      <div className="cart">
        Cart ({cartCount})
      </div>

    </header>
  );
}

export default Header;