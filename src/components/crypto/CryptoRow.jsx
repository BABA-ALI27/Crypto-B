import React from 'react';
import { Link } from 'react-router-dom';

const CryptoRow = ({ id, name, symbol, price, change, icon }) => {
  const isPositive = change >= 0;
  
  return (
    <Link to={`/asset/${id}`} className="block">
      <div className="flex items-center justify-between py-4 px-6 hover:bg-gray-50 transition-colors">
        <div className="flex items-center space-x-4">
          <img src={icon} alt={name} className="w-8 h-8 rounded-full" />
          <div>
            <h3 className="font-semibold text-gray-900">{name}</h3>
            <p className="text-sm text-gray-500 uppercase">{symbol}</p>
          </div>
        </div>
        <div className="text-right">
          <p className="font-semibold text-gray-900">${price.toLocaleString()}</p>
          <p className={`text-sm ${isPositive ? 'text-green-600' : 'text-red-600'}`}>
            {isPositive ? '+' : ''}{change.toFixed(2)}%
          </p>
        </div>
      </div>
    </Link>
  );
};

export default CryptoRow;