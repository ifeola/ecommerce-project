import { useEffect, useRef } from "react";
import Product from "./Product";
import ProductCardSkeleton from "./ProductCardSkeleton";

function Products({ products, isLoading }) {
	const containerRef = useRef(null);
	useEffect(() => {
		const element = containerRef.current;
		if (element) {
			element.scrollTop = element.scrollHeight;
		}
	}, [products]);

	if (isLoading) {
		return (
			<div className="grid-mine gap-4 overflow-y-auto">
				{Array.from({ length: 8 }).map((_, i) => (
					<ProductCardSkeleton key={i} />
				))}
			</div>
		);
	}

	return (
		<div className="grid-mine gap-4 overflow-y-auto" ref={containerRef}>
			{products.map((product) => {
				return (
					<Product
						name={product.name}
						img={product.img}
						price={product.price}
						description={product.description}
						isNewArrival={product.is_new_arrival}
						id={product.id}
						key={product.id}
					/>
				);
			})}
		</div>
	);
}

export default Products;
