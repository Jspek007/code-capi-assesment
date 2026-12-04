import { commerceProvider } from "@/src/lib/providers";
import { ProductCard } from "../components/plp/ProductCard";

export default function ProductsPage() {
  return (
    <main className="mx-auto max-w-7xl px-6 py-10 lg:px-12 w-full">
      <ProductCatalog />
    </main>
  );
}

async function ProductCatalog() {
  const products = await commerceProvider.getProducts();

  return (
    <div className="grid grid-cols-3 gap-4">
      {products.map((product) => {
        return <ProductCard key={product.id} product={product} />;
      })}
    </div>
  );
}
