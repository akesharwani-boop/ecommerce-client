import type { Product } from "../types/product.types";

interface Props{
product:Product
}

export const ProductCard =({product}:Props)=>{
    return(

        <div  className="border rounded-xl p-3 shadow-sm">
         <img
         src={product.images[0]}
        alt={product.title}
         className="h-40 w-full object-cover rounded-lg"
         />
         <h3 className="font-semibold mt-2">{product.title}</h3>
      <p className="text-sm text-gray-500">₹ {product.price}</p>
        </div>
    )
}