import { useEffect, useRef } from "react";
import Product from "./Product";

function Products({ products, isNewArrival }) {
	const containerRef = useRef(null);
	useEffect(() => {
		const element = containerRef.current;
		if (element) {
			element.scrollTop = element.scrollHeight;
		}
	}, [products]);

	return (
		<div className="grid-mine gap-4 overflow-y-auto" ref={containerRef}>
			{products.map((product) => {
				return (
					<Product
						name={product.name}
						image={product.img[0]}
						price={product.price}
						description={product.description}
						isNewArrival={isNewArrival && product.isNewArrival}
						id={product.id}
						key={product.id}
					/>
				);
			})}
		</div>
	);
}

export default Products;
