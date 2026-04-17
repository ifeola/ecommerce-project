import { useEffect, useState } from "react";

function usePagination(data, productsPerPage) {
	const [currentPage, setCurrentPage] = useState(1);
	const [currentProducts, setCurrentProducts] = useState([]);
	const [totalPages, setTotalPages] = useState(0);

	useEffect(() => {
		if (!data || data.length === 0) return;

		function getData() {
			const indexOfLastItem = productsPerPage * currentPage;
			const indexOfFirstItem = indexOfLastItem - productsPerPage;
			setCurrentProducts(data.slice(indexOfFirstItem, indexOfLastItem));
			setTotalPages(Math.ceil(data.length / productsPerPage));
		}

		getData();
	}, [data, productsPerPage, currentPage]);

	return { currentProducts, totalPages, currentPage, setCurrentPage };
}

export default usePagination;
