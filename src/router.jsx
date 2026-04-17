import { createBrowserRouter } from "react-router";
import App from "./App";
import Collections from "./pages/Collections";
import HomePage from "./pages/HomePage";
import NewArrivals from "./pages/NewArrivals";
import ProductDetails from "./pages/ProductDetails";
// import axios from "axios";

/* async function loadDetail({params}) {
	try {
		const response = await axios.get()
	} catch (error) {
		
	}
} */

const router = createBrowserRouter([
	{
		path: "/",
		Component: App,
		children: [
			{
				path: "/",
				Component: HomePage,
			},
			{
				path: "/collections",
				Component: Collections,
				children: [
					{
						path: "/collections/:id",
						Component: ProductDetails,
						// loader: loadDetail
					},
				],
			},
			{
				path: "/new arrivals",
				Component: NewArrivals,
			},
		],
	},
]);

export default router;
