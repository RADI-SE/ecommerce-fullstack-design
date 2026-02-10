import { useEffect, useState } from "react";


function Countdown({ targetDate }) {
    const calculateTimeLeft = () => {
        if (!targetDate) return null;

        const target = new Date(targetDate).getTime();
        if (isNaN(target)) return null;

        const diff = target - Date.now();
        if (diff <= 0) return null;

        return {
            Days: Math.floor(diff / (1000 * 60 * 60 * 24)),
            Hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
            Min: Math.floor((diff / (1000 * 60)) % 60),
            Sec: Math.floor((diff / 1000) % 60),
        };
    };

    const [timeLeft, setTimeLeft] = useState(() => calculateTimeLeft());

    useEffect(() => {
        const timer = setInterval(() => {
            const updated = calculateTimeLeft();
            setTimeLeft(updated);

            if (!updated) clearInterval(timer);
        }, 1000);

        return () => clearInterval(timer);
    }, [targetDate]);

    if (!timeLeft) {
        return (
            <div className="text-sm text-gray-500 mt-2">
                Offer expired
            </div>
        );
    }
// 198px x 113pxflex,flex-col ,title, line
    return (
        <>
            <div className="countdown w-[198px] h-[113px] flex flex-col justify-center items-start  rounded-md">
                <div className=" flex flex-col justify-center leading-tight">

                <span className="text-sm font-bold text-gray-700">Deals and offers</span>
                <span className="text-xs text-gray-500"> Hygiene equipments</span>
                </div>

                <div className="flex gap-1 mt-2">
                    {Object.entries(timeLeft).map(([label, value]) => (
                        <div
                            key={label}
                            className="flex flex-col justify-center items-center bg-gray-500 w-[45px] h-[50px] rounded-md"
                        >
                            <span className="text-lg font-semibold text-white">
                                {String(value).padStart(2, "0")}
                            </span>
                            <span className="text-xs text-gray-300">{label}</span>
                        </div>
                    ))}
                </div>
            </div>
        </>
    );
}

export default Countdown;
