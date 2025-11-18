export type Gender = 'male' | 'female';

export interface BMIData {
  height: number;
  weight: number;
  age: number;
  gender: Gender;
}

export interface BMIResult {
  bmi: number;
  category: string;
  range: string;
}