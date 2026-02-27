import { useState } from "react";

function usePagination(data, productsPerPage) {
	const [currentPage, setCurrentPage] = useState(1);

	const indexOfLastItem = productsPerPage * currentPage;
	const indexOfFirstItem = indexOfLastItem - productsPerPage;
	const totalPages = Math.ceil(data.length / productsPerPage);
	const currentProducts = data.slice(indexOfFirstItem, indexOfLastItem);

	return { currentProducts, totalPages, currentPage, setCurrentPage };
}

export default usePagination;
