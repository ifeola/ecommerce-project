import { BackwardArrow, Box, ForwardArrow } from "../assets/icons";
import { products } from "../assets/products";
import Button from "../components/Button";
import Products from "../components/Products";
import usePagination from "../hooks/usePagination";

function HomePage() {
	const PRODUCTS_PER_PAGE = 6;
	const { currentProducts, totalPages, currentPage, setCurrentPage } =
		usePagination(products, PRODUCTS_PER_PAGE);

	function getNextPage() {
		setCurrentPage((prev) => Math.min(prev + 1, totalPages));
	}

	function getPreviousPage() {
		setCurrentPage((prev) => Math.max(prev - 1, 1));
	}

	return (
		<section className="w-3/4 max-w-[1240px] mx-auto">
			<div className="min-h-dvh flex flex-col items-center justify-center">
				<h1 className="text-6xl font-bold max-w-[56ch]">
					Shop Smarter, Live Better
				</h1>
				<p className="text-base leading-5 max-w-[32ch] text-center mt-3 text-gray-400">
					Discover high-quality products at unbeatable prices — curated just for
					you.
				</p>
				<div className="flex items-center gap-4 mt-6">
					<Button
						style={
							"bg-[#fe7f2d] h-12 min-w-10 border-transparent px-10 basis-2/4"
						}
					>
						<span>Shop Now</span>
					</Button>
					<Button
						style={"border border-[#233d4d] h-12 min-w-10 px-10 basis-2/4"}
					>
						<span>Browse Categories</span>
					</Button>
				</div>
			</div>
			<div className="mb-24">
				<div className="flex items-center flex-col gap-2 justify-end mt-6 w-full">
					<div className="flex items-center gap-2 mb-6 w-full justify-start">
						<span>
							<Box style="text-[#fe7f2d]" />
						</span>
						<h4 className="text-xl font-semibold">All Products</h4>
					</div>
					<div className="w-full">
						<Products products={currentProducts} />
					</div>
					<div className="w-full flex items-center justify-end gap-2 mt-6">
						<Button
							clickHandler={getPreviousPage}
							style={`bg-gray-300 px-3 h-8 min-w-10 text-[#09090b] border-transparent gap-1 ${currentPage === 1 ? "inactive-button" : ""}`}
							content="Previous page"
							disabled={currentPage === 1}
						>
							<BackwardArrow />
							<span>Prev</span>
						</Button>
						<Button
							clickHandler={getNextPage}
							style={`bg-gray-300 px-3 h-8 min-w-10 text-[#09090b] border-transparent gap-1 ${currentPage === totalPages ? "inactive-button" : ""}`}
							content="Next page"
							disabled={currentPage === totalPages}
						>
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
