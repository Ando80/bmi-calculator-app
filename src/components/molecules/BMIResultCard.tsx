import React from 'react';
import { Bookmark, Share } from '@mui/icons-material';
import type { BMIResult } from '../../../types/bmi.types';

interface BMIResultCardProps {
  result: BMIResult;
}

const BMIResultCard: React.FC<BMIResultCardProps> = ({ result }) => {
  return (
    <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-3xl p-8 shadow-2xl text-white">
      <p className="text-center text-sm opacity-90 mb-2">Your BMI is</p>
      
      <div className="text-center mb-2">
        <span className="text-6xl font-bold">{result.bmi}</span>
        <span className="text-2xl ml-1">kg/m²</span>
      </div>
      
      <p className="text-center text-lg mb-6">({result.category})</p>
      
      <p className="text-center text-sm leading-relaxed opacity-90 mb-6">
        A BMI of {result.range} indicates that you are at a healthy weight for your height. 
        By maintaining a healthy weight, you lower your risk of developing serious health problems.
      </p>
      
      <div className="flex justify-center gap-6">
        <button className="w-12 h-12 bg-white bg-opacity-20 rounded-full flex items-center justify-center hover:bg-opacity-30 transition-all">
          <Bookmark />
        </button>
        <button className="w-12 h-12 bg-white bg-opacity-20 rounded-full flex items-center justify-center hover:bg-opacity-30 transition-all">
          <Share />
        </button>
      </div>
    </div>
  );
};

export default BMIResultCard;