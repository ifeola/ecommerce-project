import { Link } from "react-router";
import Button from "./Button";

function Product({ img, name, description, price, isNewArrival = null, id }) {
	return (
		<Link
			to={`/collections/${id}`}
			className="grid grid-rows-subgrid grid-cols-1 row-span-3 relative min-w-0 wrap-break-word rounded-md text-gray-100 text-left border border-[#27272a] bg-[#111111] max-w-96 overflow-hidden"
			key={id}>
			<img
				className="object-cover aspect-square"
				// src={`https://ik.imagekit.io/abayomi/ecommerce-wears/${image_url}.webp?updatedAt=1772291201794`}
				src={img[0]}
				alt={img[0]}
			/>
			{isNewArrival && (
				<span className="px-2 py-1.5 absolute top-2 right-2 z-10 bg-gray-900 text-sm font-medium rounded-md">
					New
				</span>
			)}
			<div className="p-6 flex flex-col grow shrink basis-[0%]">
				<h3 className="text-[1.125rem] font-semibold leading-7 line-clamp-1">
					{name}
				</h3>
				<p className="text-sm text-[#a1a1aa] line-clamp-2">{description}</p>
				<p className="text-[1.5rem] leading-8 font-medium mt-2">₦{price}</p>
			</div>
			<div className="flex items-center px-6 pb-6 gap-2">
				<Button style="bg-white px-4 h-10 min-w-10 border-transparent text-[#09090b]">
					<span>Buy now</span>
				</Button>
				<Button style="px-4 h-10 border-[#233d4d] min-w-10">
					<span>Add to cart</span>
				</Button>
			</div>
		</Link>
	);
}

export default Product;
