import { useState } from "react";
import { useQuery } from "@tanstack/react-query";

import Header from "../components/Header";
import ProductGrid from "../components/ProductGrid";
import Spinner from "../components/Spinner";

import { getProducts } from "../api/productApi";
import SortDropdown from "../components/SortDropdown";

function Home() {
  const [search, setSearch] = useState("");
  const [cart, setCart] = useState([]);
  const [sort, setSort] = useState("");

  const { data, isLoading, error } = useQuery({
    queryKey: ["products"],
    queryFn: getProducts,
  });

  const handleAddToCart = (product) => {
    setCart((prev) => [...prev, product]);
  };

  if (isLoading) return <Spinner />;

  if (error) return <h2>Error Loading Products</h2>;

  return (
    <>
      <Header
        cartCount={cart.length}
        search={search}
        setSearch={setSearch}
      />

      <SortDropdown sort={sort} setSort={setSort} />

      <ProductGrid
        products={[...data.products]
          .filter((p) =>
            (p.title ?? p.name ?? "")
              .toLowerCase()
              .includes(search.toLowerCase())
          )
          .sort((a, b) => {
            if (sort === "low") return a.price - b.price;
            if (sort === "high") return b.price - a.price;
            return 0;
          })}
        onAddToCart={handleAddToCart}
      />
    </>
  );
}

export default Home;