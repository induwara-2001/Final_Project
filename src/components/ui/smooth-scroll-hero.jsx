"use client";
import React from "react";
import {
	motion,
	useMotionTemplate,
	useScroll,
	useTransform,
} from "framer-motion";

const SmoothScrollHeroBackground = ({
	scrollHeight,
	desktopImage,
	mobileImage,
	initialClipPercentage,
	finalClipPercentage,
	children,
}) => {
	const { scrollY } = useScroll();
	const [isMobile, setIsMobile] = React.useState(false);

	React.useEffect(() => {
		const checkMobile = () => setIsMobile(window.innerWidth < 768);
		checkMobile();
		window.addEventListener("resize", checkMobile);
		return () => window.removeEventListener("resize", checkMobile);
	}, []);

	const clipStart = useTransform(
		scrollY,
		[0, scrollHeight],
		[isMobile ? 0 : initialClipPercentage, 0]
	);
	const clipEnd = useTransform(
		scrollY,
		[0, scrollHeight],
		[isMobile ? 100 : finalClipPercentage, 100]
	);

	const clipPath = useMotionTemplate`polygon(${clipStart}% ${clipStart}%, ${clipEnd}% ${clipStart}%, ${clipEnd}% ${clipEnd}%, ${clipStart}% ${clipEnd}%)`;

	const backgroundSize = useTransform(
		scrollY,
		[0, scrollHeight + 500],
		[isMobile ? "cover" : "170%", "100%"]
	);

	return (
		<motion.div
			className="sticky top-0 h-screen w-full bg-black overflow-hidden flex items-center justify-center"
			style={{
				clipPath: isMobile ? "none" : clipPath,
				willChange: "transform, opacity",
			}}
		>
			{/* Mobile background */}
			<motion.div
				className="absolute inset-0 md:hidden bg-cover bg-center"
				style={{
					backgroundImage: `url(${mobileImage})`,
				}}
			/>
			{/* Desktop background */}
			<motion.div
				className="absolute inset-0 hidden md:block"
				style={{
					backgroundImage: `url(${desktopImage})`,
					backgroundSize,
					backgroundPosition: "center",
					backgroundRepeat: "no-repeat",
				}}
			/>

			{/* Optional Content Overlay */}
			{children && (
				<div className="relative z-10 h-full w-full flex items-center justify-center p-4 sm:p-8">
					{children}
				</div>
			)}
		</motion.div>
	);
};

/**
 * A smooth scroll hero component with parallax background effect
 */
const SmoothScrollHero = ({
	scrollHeight = 1500,
	desktopImage = "https://images.unsplash.com/photo-1588598198321-9735fd52455b?q=80&w=2000&auto=format&fit=crop",
	mobileImage = "https://images.unsplash.com/photo-1546708973-b339540b5162?q=80&w=1000&auto=format&fit=crop",
	initialClipPercentage = 20,
	finalClipPercentage = 80,
	children,
}) => {
	return (
		<div
			style={{ height: `calc(${scrollHeight}px + 100vh)` }}
			className="relative w-full"
		>
			<SmoothScrollHeroBackground
				scrollHeight={scrollHeight}
				desktopImage={desktopImage}
				mobileImage={mobileImage}
				initialClipPercentage={initialClipPercentage}
				finalClipPercentage={finalClipPercentage}
			>
				{children}
			</SmoothScrollHeroBackground>
		</div>
	);
};

export default SmoothScrollHero;
