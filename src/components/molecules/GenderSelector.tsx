import React from 'react';
import GenderIcon from '../atoms/GenderIcon';
import type { Gender } from "../../../types/bmi.types";

interface GenderSelectorProps {
  selectedGender: Gender;
  onGenderChange: (gender: Gender) => void;
}

const GenderSelector: React.FC<GenderSelectorProps> = ({ 
  selectedGender, 
  onGenderChange 
}) => {
  return (
    <div className="flex gap-4 justify-center">
      <GenderIcon
        gender="male"
        isSelected={selectedGender === 'male'}
        onClick={() => onGenderChange('male')}
      />
      <GenderIcon
        gender="female"
        isSelected={selectedGender === 'female'}
        onClick={() => onGenderChange('female')}
      />
    </div>
  );
};

export default GenderSelector;