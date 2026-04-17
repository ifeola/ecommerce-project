const ProductCardSkeleton = () => {
	return (
		<div className="grid grid-rows-subgrid grid-cols-1 row-span-3 relative min-w-0 rounded-md border border-[#27272a] bg-[#111111] max-w-96 overflow-hidden animate-pulse">
			{/* Image skeleton */}
			<div className="aspect-square bg-[#27272a]" />

			{/* Text section */}
			<div className="p-6 flex flex-col gap-3">
				<div className="h-6 w-3/4 bg-[#27272a] rounded" />
				<div className="h-4 w-full bg-[#27272a] rounded" />
				<div className="h-4 w-2/3 bg-[#27272a] rounded" />
				<div className="h-6 w-1/3 bg-[#27272a] rounded mt-2" />
			</div>

			{/* Buttons */}
			<div className="flex items-center px-6 pb-6 gap-2">
				<div className="h-10 w-24 bg-[#27272a] rounded-md" />
				<div className="h-10 w-28 bg-[#27272a] rounded-md" />
			</div>
		</div>
	);
};

export default ProductCardSkeleton;
