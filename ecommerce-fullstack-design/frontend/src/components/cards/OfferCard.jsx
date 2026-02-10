import React from "react";

function OfferCard({ title, line1, line2, bgColor }) {
  return (
    <div
      className={`w-[200px] h-[95px] flex flex-col justify-start items-start
      pt-2 pl-2 leading-tight font-semibold border rounded-md text-white ${bgColor}`}
    >
      <p>{title}</p>
      <p>{line1}</p>
      <p>{line2}</p>
    </div>
  );
}

export default OfferCard;
