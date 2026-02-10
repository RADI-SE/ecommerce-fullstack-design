import React from "react";

function CategoryMenu({ categories = [] }) {
  return (
    <div className="Menu w-[200px] h-[360px] p-3 ">
      <ul className="flex flex-col items-start gap-2 pb-[48px]">
        {categories.map((category, index) => (
          <li
            key={index}
            className="cursor-pointer p-1 rounded w-full text-left
                       font-semibold text-gray-700 hover:bg-blue-300
                       first:font-semibold first:text-black"
          >
            {category}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default CategoryMenu;
