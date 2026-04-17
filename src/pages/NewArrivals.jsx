import Products from "../components/Products";
// import useFetch from "../hooks/useFetch";
import { products } from "../assets/products";

function NewArrivals() {
	// const { data, loading } = useFetch(
	// 	"http://localhost:8001/api/v1/new-arrivals"
	// );

	return (
		<section className="py-28">
			<div className="w-3/4 max-w-310 mx-auto">
				<Products products={products} isLoading={false} />
			</div>
		</section>
	);
}

export default NewArrivals;
