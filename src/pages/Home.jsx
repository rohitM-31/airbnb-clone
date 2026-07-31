import { useState } from "react";
import Categories from "../components/Categories";
import ListingCard from "../components/ListingCard";
import { listings, categories } from "../data/listings";

export default function Home() {
  const [activeCategory, setActiveCategory] = useState(categories[0].id);

  return (
    <>
      <Categories active={activeCategory} onSelect={setActiveCategory} />
      <main className="listings-grid">
        {listings.map((listing) => (
          <ListingCard key={listing.id} listing={listing} />
        ))}
      </main>
    </>
  );
}
