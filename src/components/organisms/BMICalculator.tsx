import React, { useState } from 'react';
import GenderSelector from '../molecules/GenderSelector';
import HeightSlider from '../molecules/HeightSlider';
import NumberInput from '../atoms/NumberInput';
import BMIResultCard from '../molecules/BMIResultCard';
import type { Gender, BMIData } from '../../../types/bmi.types';
import { calculateBMI } from '../../../utils/bmiCalculator';
import { KeyboardArrowDown } from '@mui/icons-material';

const BMICalculator: React.FC = () => {
  const [bmiData, setBmiData] = useState<BMIData>({
    height: 172,
    weight: 58,
    age: 22,
    gender: 'female'
  });

  const [showResult, setShowResult] = useState(false);

  const result = calculateBMI(bmiData.height, bmiData.weight);

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-gray-100 relative">
      <div className="max-w-2xl mx-auto px-4 py-6">
        <div className="mb-10">
          <h1 className="text-2xl font-bold text-gray-800">BMI Calculator</h1>
        </div>

        <div className="mb-8">
          <GenderSelector
            selectedGender={bmiData.gender}
            onGenderChange={(gender: Gender) => 
              setBmiData({ ...bmiData, gender })
            }
          />
        </div>

        <div className="mb-8">
          <HeightSlider
            value={bmiData.height}
            onChange={(height) => setBmiData({ ...bmiData, height })}
          />
        </div>

        <div className="grid grid-cols-2 gap-3 mb-6">
          <NumberInput
            label="Weight (in kg)"
            value={bmiData.weight}
            onChange={(weight) => setBmiData({ ...bmiData, weight })}
            min={30}
            max={200}
            type="scroll"
          />
          <NumberInput
            label="Age"
            value={bmiData.age}
            onChange={(age) => setBmiData({ ...bmiData, age })}
            min={10}
            max={120}
            type="buttons"
          />
        </div>
      </div>

      <div 
        className={`fixed left-0 right-0 transition-all duration-500 ease-in-out ${
          showResult ? 'bottom-20' : '-bottom-full'
        }`}
        style={{ zIndex: 40 }}
      >
        <div className="max-w-2xl mx-auto px-4">
          <BMIResultCard result={result} />
        </div>
      </div>

      <div className="fixed bottom-0 left-0 right-0 flex justify-center" style={{ zIndex: 50 }}>
        <div className="w-full max-w-2xl bg-blue-600 rounded-t-3xl shadow-2xl">
          <div className="flex justify-around items-center py-3 px-6">
            <button className="flex flex-col items-center text-white opacity-70 hover:opacity-100 transition-opacity">
              <span className="text-xl mb-1">📊</span>
              <span className="text-[10px] font-medium tracking-wide">ACTIVITY</span>
            </button>
            
            <button 
              onClick={() => setShowResult(!showResult)}
              className="flex items-center justify-center w-14 h-14 bg-black rounded-full -mt-7 shadow-xl hover:scale-105 transition-transform"
            >
              {showResult ? (
                <KeyboardArrowDown className="text-white text-2xl" />
              ) : (
                <span className="text-white font-bold text-base">BMI</span>
              )}
            </button>
            
            <button className="flex flex-col items-center text-white opacity-70 hover:opacity-100 transition-opacity">
              <span className="text-xl mb-1">👤</span>
              <span className="text-[10px] font-medium tracking-wide">PROFILE</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BMICalculator;