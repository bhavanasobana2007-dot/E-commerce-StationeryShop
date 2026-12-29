
import ProductCard from "../Components/ProductCard";
function Home() {
  const products = [
    {
      id: 1,
      name: "Blue Ball Pen",
      price: 20,
      image: "/images/Ball Pen.png",
      category: "Pens"
    },
    {
      id: 2,
      name: "Files",
      price: 80,
      image: "/images/Files.png",
      category: "Files"
    },
    {
      id: 3,
      name: "Magnetic Bookmarks",
      price: 120,
      image: "/images/Magnetic Bookmark Set.png",
      category: "Art Supplies"
    },
    {
      id: 4,
      name: "Mystery Stationery Box",
      price: 30,
      image: "/images/Mystery Stationery Box.png",
      category: "Stationery Boxes"
    },
    {
      id: 5,
      name: "Pastel Highlighters",
      price: 50,
      image: "/images/Pastel Highlighters.png",
      category: "Art Supplies"
    },
    {
      id: 6,
      name: "Eraser",
      price: 60,
      image: "/images/Eraser.png",
      category: "Art Supplies"
    }
  ];

  return (
    <div className="home">
      <h1>Welcome to Our Stationery Shop!</h1>
      <p>Everything you need for writing and creativity.</p>

      <h2 id="products">Our Stationery Products</h2>

      <div className="product-grid">
        {products.map((product) => (
        
 <ProductCard
            key={product.id}
            image={product.image}
            name={product.name}
            price={product.price}
          />

        ))}
      </div>
    </div>
  );
}

export default Home;
