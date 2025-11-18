import { Male, Female } from '@mui/icons-material';
import type { Gender } from "../../../types/bmi.types";

interface GenderIconProps {
  gender: Gender;
  isSelected: boolean;
  onClick: () => void;
}

const GenderIcon: React.FC<GenderIconProps> = ({ gender, isSelected, onClick }) => {
  return (
    <button
      onClick={onClick}
      className={`flex flex-col items-center justify-center w-52 h-48 sm:w-52 sm:h-48 rounded-2xl transition-all duration-300 ${
        isSelected
          ? 'bg-white border-4 border-black shadow-lg scale-105'
          : 'bg-white border-2 border-gray-200 hover:border-gray-300'
      }`}
    >
      {gender === 'male' ? (
        <Male className={`${isSelected ? 'text-orange-500' : 'text-orange-400'}`}
         style={{ fontSize: '4rem' }}
        />
      ) : (
        <Female className={`${isSelected ? 'text-pink-500' : 'text-pink-400'}`}
         style={{ fontSize: '4rem' }} 
        />
      )}
      <span className="mt-2 text-sm font-medium text-gray-700">
        {gender === 'male' ? 'Male' : 'Female'}
      </span>
    </button>
  );
};

export default GenderIcon;