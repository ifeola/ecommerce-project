import { BackwardArrow, ForwardArrow } from "../assets/icons";
import { products } from "../assets/products";
import Button from "../components/Button";
import Products from "../components/Products";
import usePagination from "../hooks/usePagination";

function Collections() {
	const PRODUCTS_PER_PAGE = 15;
	const { currentProducts, totalPages, currentPage, setCurrentPage } =
		usePagination(products, PRODUCTS_PER_PAGE);

	function getNextPage() {
		setCurrentPage((prev) => Math.min(prev + 1, totalPages));
	}

	function getPreviousPage() {
		setCurrentPage((prev) => Math.max(prev - 1, 1));
	}

	return (
		<section className="py-28">
			<div className="w-3/4 max-w-[1240px] mx-auto">
				<div>
					<Products products={currentProducts} />
				</div>
				<div className="flex items-center gap-2 justify-end mt-6">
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
		</section>
	);
}

export default Collections;
