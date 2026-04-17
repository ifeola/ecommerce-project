import axios from "axios";
import { useEffect, useState } from "react";

function useFetch(url) {
	const [data, setData] = useState(null);
	const [loading, setLoading] = useState(true);
	const [error, setError] = useState(null);

	useEffect(() => {
		async function getData() {
			try {
				const response = await axios.get(url);
				const data = await response.data;
				setData(data);
			} catch (err) {
				setError(err);
			} finally {
				setLoading(false);
			}
		}

		getData();
	}, [url]);

	return { data, loading, error };
}

export default useFetch;
