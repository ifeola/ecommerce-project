import { Link } from "react-router";

function FeaturedCategory({ title, image, path, id }) {
	const newTitle = title[0].toUpperCase() + title.slice(1, title.length);
	return (
		<Link
			to={path}
			className="bg-secondary h-24 flex items-center justify-center relative overflow-hidden group"
			key={id}>
			<img
				src={image}
				alt={image}
				className="absolute inset-0 content-none w-full h-full object-cover rounded-md transition-all group-hover:scale-150"
			/>
			<div className="isolate w-full h-full bg-black/70 grid place-content-center">
				<span className="font-medium text-lg transition-all group-hover:text-hover-primary">
					{newTitle}
				</span>
			</div>
		</Link>
	);
}

export default FeaturedCategory;
