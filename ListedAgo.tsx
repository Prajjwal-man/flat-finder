"use client";
import { useEffect, useState } from "react";

type Props = {
  start: number;
};  
export default function ListedAgo({ start }: Props) {
  const [minutes, setMinutes] = useState(start);
 

  // TODO (Task 3): add 1 to minutes every 60 seconds, and stop the timer when the card is removed.

  return <p className="ago">Listed {minutes} min ago</p>;
}
