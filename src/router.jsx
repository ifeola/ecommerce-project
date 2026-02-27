import { createBrowserRouter } from "react-router";
import App from "./App";
import Collections from "./pages/Collections";
import HomePage from "./pages/HomePage";
import NewArrivals from "./pages/NewArrivals";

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
			},
			{
				path: "/new arrivals",
				Component: NewArrivals,
			},
		],
	},
]);

export default router;
