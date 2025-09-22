
import React from 'react';
const PaginationUI: React.FC = () => {
  return (
    <div
      className="w-[1130px] ml-6 h-[68.94px] bg-gray-200
  rounded-md flex items-center justify-center space-x-8"
      style={{
        transform: 'rotate(0deg)',
        opacity: 1,
        background: "f7f7f9",
      }}
    >
      {[1, 2, 3, 4, 5].map((num) => (
        <div
          key={num}
          className={`w-16 h-full flex items-center justify-center rounded ${
            num === 3
              ? 'bg-blue-400 text-white'
              : 'text-black'
          }`}
        >
          {num}
        </div>
      ))}
    </div>
  );
};

export default PaginationUI;