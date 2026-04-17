import { BackwardArrow, Box, ForwardArrow } from "../assets/icons";
import Button from "../components/Button";
import FeaturedCategory from "../components/FeaturedCategory";
import Products from "../components/Products";
import usePagination from "../hooks/usePagination";
// import useFetch from "../hooks/useFetch";

// Images
import newArrivals from "/images/new_arrivals.webp";
import men from "/images/men.webp";
import women from "/images/women.webp";
import accessories from "/images/accessories.webp";
// import ProductCardSkeleton from "../components/ProductCardSkeleton";
import { products } from "../assets/products";

function HomePage() {
	const featured = [
		{
			id: 1,
			image: men,
			title: "men",
		},
		{
			id: 2,
			image: women,
			title: "women",
		},
		{
			id: 3,
			image: accessories,
			title: "accessories",
		},
		{
			id: 4,
			image: newArrivals,
			title: "new arrivals",
		},
	];

	// const { data, loading, error } = useFetch(
	// 	"http://localhost:8001/api/v1/products"
	// );

	const PRODUCTS_PER_PAGE = 6;
	const { currentProducts, totalPages, currentPage, setCurrentPage } =
		usePagination(products, PRODUCTS_PER_PAGE);

	function getNextPage() {
		setCurrentPage((prev) => Math.min(prev + 1, totalPages));
	}

	function getPreviousPage() {
		setCurrentPage((prev) => Math.max(prev - 1, 1));
	}

	// if (error) return <div>error.message</div>;
	// if (loading) return <ProductCardSkeleton />;

	return (
		<section className="w-3/4 max-w-310 mx-auto">
			<div className="min-h-dvh flex flex-col items-center justify-center">
				<h1 className="text-6xl font-bold max-w-[56ch] text-center">
					Shop Smarter, Live Best
				</h1>
				<p className="text-base leading-5 max-w-[32ch] text-center mt-3 text-gray-400">
					Discover high-quality products at unbeatable prices — curated just for
					you.
				</p>
				<div className="flex items-center gap-4 mt-6">
					<Button
						style={
							"bg-primary h-12 min-w-10 border-transparent px-10 basis-2/4"
						}>
						<span>Shop Now</span>
					</Button>
					<Button
						style={"border border-secondary h-12 min-w-10 px-10 basis-2/4"}>
						<span>Browse Categories</span>
					</Button>
				</div>
			</div>
			<div className="grid grid-cols-4 gap-2 my-24">
				{featured.map((feature) => {
					return <FeaturedCategory {...feature} key={feature.id} />;
				})}
			</div>
			<div className="mb-24">
				<div className="flex items-center flex-col gap-2 justify-end mt-6 w-full">
					<div className="flex items-center gap-2 mb-6 w-full justify-start">
						<span>
							<Box style="text-primary" />
						</span>
						<h4 className="text-xl font-semibold">All Products</h4>
					</div>
					<div className="w-full">
						<Products products={currentProducts} isLoading={false} />
					</div>
					<div className="w-full flex items-center justify-end gap-2 mt-6">
						<Button
							clickHandler={getPreviousPage}
							style={`bg-gray-300 px-3 h-8 min-w-10 text-[#09090b] border-transparent gap-1 ${
								currentPage === 1 ? "inactive-button" : ""
							}`}
							content="Previous page"
							disabled={currentPage === 1}>
							<BackwardArrow />
							<span>Prev</span>
						</Button>
						<Button
							clickHandler={getNextPage}
							style={`bg-gray-300 px-3 h-8 min-w-10 text-[#09090b] border-transparent gap-1 ${
								currentPage === totalPages ? "inactive-button" : ""
							}`}
							content="Next page"
							disabled={currentPage === totalPages}>
							<span>Next</span>
							<ForwardArrow />
						</Button>
					</div>
				</div>
			</div>
		</section>
	);
}

export default HomePage;
