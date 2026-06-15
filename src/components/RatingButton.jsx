import React from "react";

export default function RatingButton({ value, selected, onClick }) {
  const isActif = value === selected;

  return (
    <button
      type="button"
      onClick={onClick}
      className={`rounded-full w-12 h-12 flex items-center justify-center text-grey-500  hover:bg-white active:bg-orange-500 hover:text-black ${
        isActif ? "bg-orange-500" : "bg-grey-900"
      }`}
    >
      {value}
    </button>
  );
}
