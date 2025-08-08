import DetailProduct from "@/components/detail-product";
import Loading from "@/components/loading";
import { Suspense } from "react";

export default async function ProductPage({
  params,
}: {
  params: { id: string };
}) {
    const { id } = await params;
  return (
    <div className="flex justify-center items-center p-5">
        <Suspense fallback={<Loading/>}>
            <DetailProduct id={id} />
        </Suspense>
    </div>
  )
}
