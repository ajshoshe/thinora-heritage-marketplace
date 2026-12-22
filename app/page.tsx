
import Link from "next/link";

const products = [
  { name: "Heritage Handloom", category: "Traditional Textiles", price: "₹2,450", image: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=700" },
  { name: "Artisan Pottery", category: "Handcrafted Objects", price: "₹1,850", image: "https://images.unsplash.com/photo-1578749556568-bc2c40e68b61?w=700" },
  { name: "Heritage Jewellery", category: "Artisan Jewellery", price: "₹3,200", image: "https://images.unsplash.com/photo-1617038220319-276d3cfab638?w=700" }
];

export default function Home() {
  return (
    <main>
      <nav className="nav">
        <Link href="/" className="logo">THINORA.</Link>
        <div className="links">
          <a href="#discover">Discover</a>
          <a href="#crafts">Crafts</a>
          <a href="#story">Our Story</a>
          <a href="#products">Collection</a>
        </div>
        <a className="navButton" href="#products">Explore Collection ↗</a>
      </nav>

      <section className="hero">
        <div className="heroText">
          <span className="eyebrow">AN INDIAN HERITAGE MARKETPLACE</span>
          <h1>Stories woven<br />into <i>every detail.</i></h1>
          <p>Discover timeless Indian craftsmanship, meaningful objects and the stories of the artisans behind them.</p>
          <a className="button" href="#products">Discover the Collection ↗</a>
        </div>
        <div className="heroImage" />
        <div className="heroNote">CRAFTED WITH CULTURE · MADE TO BE CHERISHED</div>
      </section>

      <section id="discover" className="intro">
        <span className="eyebrow">A WORLD OF TIMELESS CRAFT</span>
        <h2>Where heritage finds<br /><i>a new expression.</i></h2>
        <p>THINORA brings together India's rich artistic traditions and contemporary living. Every creation carries a story, a place and a human touch.</p>
      </section>

      <section id="crafts" className="crafts">
        <div className="sectionHead">
          <div><span className="eyebrow">EXPLORE BY CRAFT</span><h2>Made by tradition.</h2></div>
          <span>Discover the beauty of handmade.</span>
        </div>
        <div className="craftGrid">
          <a className="craft textile" href="#products"><span>01 / TEXTILES</span><h3>Woven Heritage ↗</h3></a>
          <a className="craft pottery" href="#products"><span>02 / OBJECTS</span><h3>Artful Living ↗</h3></a>
          <a className="craft jewellery" href="#products"><span>03 / JEWELLERY</span><h3>Stories in Detail ↗</h3></a>
        </div>
      </section>

      <section id="story" className="story">
        <div className="storyImage" />
        <div className="storyText">
          <span className="eyebrow">ROOTED IN THE LAND</span>
          <h2>Every craft has<br />a <i>story to tell.</i></h2>
          <p>Inspired by India's cultural landscapes and generations of artisans, THINORA celebrates the connection between people, place and creativity.</p>
          <a className="textLink" href="#products">Explore our philosophy ↗</a>
        </div>
      </section>

      <section id="products" className="products">
        <span className="eyebrow">THE THINORA EDIT</span>
        <h2>Objects with a soul.</h2>
        <div className="productGrid">
          {products.map((product) => (
            <article className="product" key={product.name}>
              <img src={product.image} alt={product.name} />
              <span>{product.category}</span>
              <h3>{product.name}</h3>
              <p>{product.price}</p>
            </article>
          ))}
        </div>
      </section>

      <footer>
        <Link href="/" className="logo">THINORA.</Link>
        <p>Rooted in Heritage. Made for the World.</p>
        <span>© 2026 THINORA. A celebration of Indian craftsmanship.</span>
      </footer>
    </main>
  );
}
