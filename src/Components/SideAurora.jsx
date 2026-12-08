import Aurora from "./ui/Aurora.jsx";
import { useAuroraColors, useIsDark } from "./tools/useAuroraColors.js";

const PALETTES = {
    dark:  ["#0e1523", "#202d47", "#074387", "#074488"],
    light: ["#38BDF8", "#8B5CF6", "#F472B6", "#E9D5FF"],
};

const SideAurora = () => {
    const isDark = useIsDark();
    const stops = useAuroraColors(PALETTES[isDark ? "dark" : "light"]);

    return (
        <>
            {/* левая: верхняя кромка у левого края, заливка идёт вправо */}
            <div className="pointer-events-none absolute -left-10 top-full h-112 w-[100vh]
                            origin-top-left -rotate-90">
                <Aurora
                    colorStops={stops}
                    amplitude={3}
                    scale={1.6}
                    blend={0.3}
                    height={0.5}
                    layers={3}
                    speed={0.8}
                    glow={0.8}
                    mouseInteraction={false}
                    lightMode={!isDark}
                />
            </div>

            {/* правая: верхняя кромка у правого края, заливка идёт влево */}
            <div className="pointer-events-none absolute left-[calc(100%+2.5rem)] top-0 h-112 w-[100vh]
                            origin-top-left rotate-90">
                <Aurora
                    colorStops={[...stops].reverse()}
                    amplitude={3}
                    scale={1.3}
                    blend={0.3}
                    height={0.5}
                    layers={3}
                    speed={0.6}
                    glow={0.8}
                    mouseInteraction={false}
                    lightMode={!isDark}
                />
            </div>
        </>
    );
};

export default SideAurora;