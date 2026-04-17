import { Link, NavLink } from "react-router";
import { Account, Cart } from "../assets/icons";

function NavBar() {
	const navList = ["new arrivals", "collections", "men", "women", "sale"];
	return (
		<header className="w-full h-20 backdrop-blur-md border-b border-white/5 fixed top-0 left-0 z-50 bg-[#111113]/75">
			<div className="h-full flex items-center justify-between mx-auto w-3/4 max-w-310">
				<Link to="/">
					<h4 className="font-bold text-2xl">Ojami</h4>
				</Link>
				<nav className="fixed md:static top-20 left-0 w-full h-[calc(100vh-5rem)] bg-[#111113]/75 md:bg-transparent">
					<ul className="uppercase flex gap-6 flex-col md:flex-row">
						{navList.map((item, key) => {
							return (
								<li key={key} className="block">
									<NavLink
										to={`/${item}`}
										className={({ isActive }) => {
											return isActive
												? "text-green-600 font-semibold"
												: "text-white text-base font-semibold";
										}}>
										{item}
									</NavLink>
								</li>
							);
						})}
					</ul>
				</nav>
				<div className="flex items-center gap-5">
					<button className="cursor-pointer">
						<Account />
					</button>
					<button className="cursor-pointer">
						<Cart />
					</button>
				</div>
			</div>
		</header>
	);
}

export default NavBar;
