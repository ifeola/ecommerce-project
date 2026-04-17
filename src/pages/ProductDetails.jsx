import { Link, useParams } from "react-router";
import {
	Star,
	ShoppingBag,
	Heart,
	ShieldCheck,
	Truck,
	RotateCcw,
} from "lucide-react";
// import { useState } from "react";
import useFetch from "../hooks/useFetch";

function ProductDetails() {
	const { data, loading, error } = useFetch(
		"http://localhost:8001/api/v1/products/1"
	);

	/* const [activeImage, setActiveImage] = useState(product.img[0]);
	const [selectedSize, setSelectedSize] = useState("M");
	const [selectedColor, setSelectedColor] = useState(product.color[0]);
	const [quantity, setQuantity] = useState(1);
	// Mocking the image imports for this example. Replace with your actual imports.
	const black_down_jacket_one =
		"https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&q=80&w=800&h=1000";
	const black_down_jacket_two =
		"https://images.unsplash.com/photo-1544022613-e87ca75a784a?auto=format&fit=crop&q=80&w=800&h=1000";
	const black_down_jacket_three =
		"https://images.unsplash.com/photo-1559551409-dadc959f76b8?auto=format&fit=crop&q=80&w=800&h=1000";
		const discountedPrice = (
			product.price -
		(product.price * product.discountPercent) / 100
	).toFixed(2); */

	const params = useParams();
	console.log(productId);

	return (
		<Link to="">
			// Calculate discounted price return (
			<div className="bg-white min-h-screen py-12 sm:py-16">
				<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
					{/* Breadcrumb */}
					<nav className="text-sm font-medium text-gray-500 mb-8 flex items-center space-x-2">
						<a href="#" className="hover:text-gray-900 transition-colors">
							Home
						</a>
						<span>/</span>
						<a href="#" className="hover:text-gray-900 transition-colors">
							{product.category}
						</a>
						<span>/</span>
						<span className="text-gray-900">{product.name}</span>
					</nav>

					<div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
						{/* Left Column: Image Gallery */}
						<div className="flex flex-col-reverse lg:flex-row gap-4 lg:gap-6">
							{/* Thumbnails */}
							<div className="flex lg:flex-col gap-4 overflow-x-auto lg:overflow-visible py-2 lg:py-0 w-full lg:w-24 shrink-0 hide-scrollbar">
								{product.img.map((imgSrc, index) => (
									<button
										key={index}
										onClick={() => setActiveImage(imgSrc)}
										className={`relative w-20 h-24 lg:w-24 lg:h-32 flex-shrink-0 rounded-xl overflow-hidden transition-all duration-200 border-2 ${
											activeImage === imgSrc
												? "border-gray-900"
												: "border-transparent hover:border-gray-300"
										}`}>
										<img
											src={imgSrc}
											alt={`Thumbnail ${index + 1}`}
											className="w-full h-full object-cover"
										/>
									</button>
								))}
							</div>

							{/* Main Image */}
							<div className="flex-1 rounded-2xl overflow-hidden bg-gray-100 aspect-[4/5] relative">
								<img
									src={activeImage}
									alt={product.name}
									className="w-full h-full object-cover"
								/>
								{product.discountPercent > 0 && (
									<div className="absolute top-4 left-4 bg-red-600 text-white text-xs font-bold px-3 py-1.5 rounded-full uppercase tracking-wide">
										-{product.discountPercent}% Off
									</div>
								)}
							</div>
						</div>

						{/* Right Column: Product Information */}
						<div className="flex flex-col pt-2 lg:pt-0">
							<div className="mb-6">
								<h1 className="text-3xl sm:text-4xl font-extrabold text-gray-900 tracking-tight mb-2">
									{product.name}
								</h1>

								{/* Ratings */}
								<div className="flex items-center space-x-2 mb-4">
									<div className="flex text-yellow-400">
										{[...Array(5)].map((_, i) => (
											<Star
												key={i}
												size={18}
												fill="currentColor"
												className="text-gray-300"
											/>
										))}
									</div>
									<span className="text-sm text-gray-500">
										{product.reviews.length} Reviews
									</span>
								</div>

								{/* Price */}
								<div className="flex items-end gap-3 mb-6">
									<span className="text-3xl font-bold text-gray-900">
										${discountedPrice}
									</span>
									{product.discountPercent > 0 && (
										<span className="text-lg text-gray-500 line-through mb-1">
											${product.price.toFixed(2)}
										</span>
									)}
								</div>

								<p className="text-base text-gray-600 leading-relaxed">
									{product.description}
								</p>
							</div>

							<hr className="border-gray-200 mb-6" />

							{/* Color Selection */}
							<div className="mb-6">
								<h3 className="text-sm font-semibold text-gray-900 mb-3">
									Color:{" "}
									<span className="text-gray-500 font-normal">
										{selectedColor}
									</span>
								</h3>
								<div className="flex gap-3">
									{product.color.map((color) => (
										<button
											key={color}
											onClick={() => setSelectedColor(color)}
											className={`w-10 h-10 rounded-full border-2 focus:outline-none transition-all ${
												selectedColor === color
													? "border-gray-900 p-0.5"
													: "border-gray-300 hover:border-gray-400"
											}`}>
											{/* Visual representation of black color. Can be mapped dynamically if multiple colors exist */}
											<div className="w-full h-full rounded-full bg-gray-900"></div>
										</button>
									))}
								</div>
							</div>

							{/* Size Selection */}
							<div className="mb-8">
								<div className="flex justify-between items-center mb-3">
									<h3 className="text-sm font-semibold text-gray-900">Size</h3>
									<a
										href="#"
										className="text-sm text-gray-500 underline hover:text-gray-900">
										Size Guide
									</a>
								</div>
								<div className="grid grid-cols-5 gap-3">
									{product.size.map((size) => (
										<button
											key={size}
											onClick={() => setSelectedSize(size)}
											className={`py-3 text-sm font-medium rounded-xl border transition-all duration-200 focus:outline-none ${
												selectedSize === size
													? "bg-gray-900 text-white border-gray-900"
													: "bg-white text-gray-900 border-gray-200 hover:border-gray-900"
											}`}>
											{size}
										</button>
									))}
								</div>
							</div>

							{/* Actions (Quantity & Add to Cart) */}
							<div className="flex gap-4 mb-8">
								<div className="flex items-center justify-between border border-gray-300 rounded-xl px-4 py-3 w-32">
									<button
										onClick={() => setQuantity(Math.max(1, quantity - 1))}
										className="text-gray-500 hover:text-gray-900 text-xl">
										−
									</button>
									<span className="text-gray-900 font-semibold">
										{quantity}
									</span>
									<button
										onClick={() => setQuantity(quantity + 1)}
										className="text-gray-500 hover:text-gray-900 text-xl">
										+
									</button>
								</div>
								<button className="flex-1 bg-gray-900 hover:bg-black text-white px-8 py-3.5 rounded-xl font-semibold flex justify-center items-center gap-2 transition-all shadow-md hover:shadow-lg">
									<ShoppingBag size={20} />
									Add to Cart
								</button>
								<button className="flex items-center justify-center p-3.5 border border-gray-300 rounded-xl text-gray-900 hover:bg-gray-50 hover:border-gray-400 transition-all">
									<Heart size={24} />
								</button>
							</div>

							{/* Value Propositions */}
							<div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
								<div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
									<Truck className="text-gray-500" size={24} />
									<span className="text-sm font-medium text-gray-700">
										Free Delivery
									</span>
								</div>
								<div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
									<RotateCcw className="text-gray-500" size={24} />
									<span className="text-sm font-medium text-gray-700">
										30 Days Return
									</span>
								</div>
								<div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
									<ShieldCheck className="text-gray-500" size={24} />
									<span className="text-sm font-medium text-gray-700">
										Secure Payment
									</span>
								</div>
							</div>

							{/* Product Details Specs Table */}
							<div>
								<h3 className="text-lg font-bold text-gray-900 mb-4">
									Product Details
								</h3>
								<div className="bg-gray-50 rounded-xl p-5 grid grid-cols-2 gap-y-4 gap-x-8 text-sm">
									<div>
										<span className="block text-gray-500 mb-1">Material</span>
										<span className="font-medium text-gray-900">
											{product.material.join(", ")}
										</span>
									</div>
									<div>
										<span className="block text-gray-500 mb-1">Fit</span>
										<span className="font-medium text-gray-900">
											{product.fit.join(", ")}
										</span>
									</div>
									<div>
										<span className="block text-gray-500 mb-1">Style</span>
										<span className="font-medium text-gray-900">
											{product.style.join(", ")}
										</span>
									</div>
									<div>
										<span className="block text-gray-500 mb-1">Season</span>
										<span className="font-medium text-gray-900">
											{product.season.join(", ")}
										</span>
									</div>
									<div>
										<span className="block text-gray-500 mb-1">Neckline</span>
										<span className="font-medium text-gray-900">
											{product.neckline.join(", ")}
										</span>
									</div>
									<div>
										<span className="block text-gray-500 mb-1">
											Sleeve Length
										</span>
										<span className="font-medium text-gray-900">
											{product.sleeveLength.join(", ")}
										</span>
									</div>
								</div>
							</div>
						</div>
					</div>
				</div>
			</div>
			);
		</Link>
	);
}

export default ProductDetails;
