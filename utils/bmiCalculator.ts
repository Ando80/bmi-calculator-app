import type { BMIResult } from '../types/bmi.types';

export const calculateBMI = (height: number, weight: number): BMIResult => {
  const heightInMeters = height / 100;
  const bmi = weight / (heightInMeters * heightInMeters);
  
  let category = '';
  let range = '';
  
  if (bmi < 18.5) {
    category = 'Underweight';
    range = '< 18.5';
  } else if (bmi >= 18.5 && bmi < 24.9) {
    category = 'Normal';
    range = '18.5 - 24.9';
  } else if (bmi >= 25 && bmi < 29.9) {
    category = 'Overweight';
    range = '25 - 29.9';
  } else {
    category = 'Obese';
    range = '≥ 30';
  }
  
  return {
    bmi: parseFloat(bmi.toFixed(1)),
    category,
    range
  };
};