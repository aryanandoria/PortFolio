"use client";

import { useEffect, useState } from "react";

export function TimeDisplay() {
	const [time, setTime] = useState<string>("");

	useEffect(() => {
		const updateTime = () => {
			const now = new Date();
			setTime(
				now.toLocaleTimeString("en-US", {
					hour: "2-digit",
					minute: "2-digit",
					hour12: true,
				}),
			);
		};
		updateTime();
		const interval = setInterval(updateTime, 60000);
		return () => clearInterval(interval);
	}, []);

	return <div className="fixed top-4 left-4 text-sm font-medium text-zinc-400">{time}</div>;
}
