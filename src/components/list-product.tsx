import {Product} from '@/type/schema'
import ProductCard from './product-card';

async function fetchData() {
  const res = await fetch('http://localhost:3000/api/products');

  if (!res.ok) {
    return null
  }

  return res.json();
}

export default async function ListProduct() {
    const products: Product[] = await fetchData();
    return <>
        <section className="grid grid-cols-4 justify-center gap-5">
            {products.map((product, i) => {
                return <ProductCard key={i} product={product} />
            })}
        </section>
    </>
}