import { getProducts } from "@/components/services/product.services";
import Title from "@/components/UI/title";

export default async function Section3() {
  const products = await getProducts();
  console.log(products);
  return (
    <section>
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <Title title="Sản phẩm nổi bật" />
        <div className="h-[1px] w-32 bg-gradient-to-r from-transparent via-[#ACCAE1] to-transparent mt-8"></div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          <div className="bg-white p-4 rounded-lg shadow-md">
          </div>
        </div>
      </div>
    </section>
  )
}