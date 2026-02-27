import { products } from "../assets/products";
import Products from "../components/Products";

function NewArrivals() {
	const newArrivals = products.filter(
		(product) => product.isNewArrival === true,
	);

	return (
		<section className="py-28">
			<div className="w-3/4 max-w-[1240px] mx-auto">
				<Products products={newArrivals} />
			</div>
		</section>
	);
}

export default NewArrivals;
