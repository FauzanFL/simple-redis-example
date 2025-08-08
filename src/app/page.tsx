import ListProduct from "@/components/list-product";
import Loading from "@/components/loading";
import { Suspense } from "react";

export default async function Home() {

  return (
    <div>
      <main className="p-4 flex flex-col items-center">
        <h1 className="font-bold text-4xl border-b-2 pb-2 mb-8">Products</h1>
        <Suspense fallback={<Loading/>}>
          <ListProduct />
        </Suspense>
      </main>
    </div>
  );
}
