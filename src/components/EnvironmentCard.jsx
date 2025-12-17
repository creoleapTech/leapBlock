import React from 'react';

const EnvironmentCard = ({ title, description, age, badge, icon, onClick }) => {
  return (
    <div
      onClick={onClick}
      className="bg-white rounded-xl p-6 cursor-pointer transition-all duration-300 hover:shadow-2xl hover:scale-[1.02] border-2 border-gray-100 hover:border-purple-400 group"
    >
      {/* Header with age and badge */}
      <div className="flex justify-between items-start mb-4">
        <span className="text-purple-600 font-semibold text-sm bg-purple-50 px-3 py-1 rounded-full">
          {age}
        </span>
        {badge && (
          <span className="bg-purple-500 text-white px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wide">
            {badge}
          </span>
        )}
      </div>

      {/* Icon */}
      <div className="flex justify-center mb-5 group-hover:scale-110 transition-transform duration-300">
        <div className="text-7xl drop-shadow-lg">{icon}</div>
      </div>

      {/* Title */}
      <h3 className="text-xl font-bold text-gray-800 text-center mb-3 group-hover:text-purple-600 transition-colors">
        {title}
      </h3>

      {/* Description */}
      <p className="text-gray-600 text-sm text-center leading-relaxed min-h-[3rem]">
        {description}
      </p>
    </div>
  );
};

export default EnvironmentCard;