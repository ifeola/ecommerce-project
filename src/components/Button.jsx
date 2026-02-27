const Button = ({ style, clickHandler, disabled = false, children = null }) => {
	return (
		<button
			className={`inline-flex items-center justify-center appearance-none select-none relative rounded-sm shrink-0 leading-5 outline-0 border font-medium isolate whitespace-nowrap text-sm  cursor-pointer ${style}`}
			onClick={clickHandler}
			disabled={disabled}
		>
			{children}
		</button>
	);
};

export default Button;
