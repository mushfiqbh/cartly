import React from "react";
import { FaRegStar, FaRegStarHalfStroke, FaStar } from "react-icons/fa6";

const Rating = (props) => {
  let full = Math.min(Math.floor(props.rating), 5);
  let half = props.rating - full > 0 ? 1 : 0;

  const stars = Array.from({ length: 5 }, (_, index) => {
    if (full) {
      full--;
      return <FaStar key={index} className="h-3.5 w-3.5" />;
    } else if (half) {
      half--;
      return <FaRegStarHalfStroke key={index} className="h-3.5 w-3.5" />;
    } else {
      return <FaRegStar key={index} className="h-3.5 w-3.5" />;
    }
  });

  return <div className="flex shrink-0 items-center gap-0.5 text-brand-500">{stars}</div>;
};

export default Rating;
