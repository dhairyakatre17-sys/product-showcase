import Greeting from "./components/Greeting";
import ProductCard from "./components/ProductCard";

export default function Page() {
  return (
    <main className="store">
      <header className="store-header">
        <div className="eyebrow"><span className="brand-mark" /> Product showcase</div>
        <h1>My Product Store</h1>
        <Greeting name="Shopper" />
      </header>

      <section aria-labelledby="collection-heading">
        <div className="section-heading">
          <h2 id="collection-heading">Product collection</h2>
          <span>02 products</span>
        </div>
        <div className="cards">
          <ProductCard title="Mechanical Keyboard" price={49} inStock={true} />
          <ProductCard title="Wireless Mouse" price={25} inStock={false} />
        </div>
      </section>
    </main>
  );
}
