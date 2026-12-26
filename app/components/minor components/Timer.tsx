"use client";

import { useEffect, useState } from "react";

function Timer() {
    const [seconds, setSeconds] = useState<number>(59);
    const [minutes, setMinutes] = useState<number>(59);
    const [hours, setHours] = useState<number>(4);

    useEffect(() => {
        const timer = setInterval(() => {
            if (seconds > 0) {
                setSeconds(seconds - 1);
            } else if (minutes > 0) {
                setMinutes(minutes - 1);
                setSeconds(59);
            } else if (hours > 0) {
                setHours(hours - 1);
                setMinutes(59);
                setSeconds(59);
            } else {
                clearInterval(timer);
            }
        }, 1000);

        return () => clearInterval(timer);
    }, [seconds, minutes, hours]);

    return (
        <div className="flex flex-row-reverse gap-x-2 text-neutral10 *:w-7 *:h-7 *:bg-neutral10 *:rounded-[4px] *:text-purple-title *:flex *:items-center *:justify-center ">
            <div>{hours.toString().padStart(2, "0")}</div>
            :
            <div>{minutes.toString().padStart(2, "0")}</div>
            :
            <div>{seconds.toString().padStart(2, "0")}</div>
        </div>
    );
}

export default Timer;