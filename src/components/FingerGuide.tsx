import React from 'react';

interface FingerGuideProps {
  isOpen: boolean;
  onClose: () => void;
}

const FingerGuide: React.FC<FingerGuideProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  const fingerColors = [
    { finger: '左手小指', keys: ['`', '1', 'Q', 'A', 'Z'], color: 'bg-pink-500' },
    { finger: '左手无名指', keys: ['2', 'W', 'S', 'X'], color: 'bg-purple-500' },
    { finger: '左手中指', keys: ['3', 'E', 'D', 'C'], color: 'bg-blue-500' },
    { finger: '左手食指', keys: ['4', '5', 'R', 'T', 'F', 'G', 'V', 'B'], color: 'bg-green-500' },
    { finger: '右手食指', keys: ['6', '7', 'Y', 'U', 'H', 'J', 'N', 'M'], color: 'bg-yellow-500' },
    { finger: '右手中指', keys: ['8', 'I', 'K', ','], color: 'bg-orange-500' },
    { finger: '右手无名指', keys: ['9', 'O', 'L', '.'], color: 'bg-red-500' },
    { finger: '右手小指', keys: ['0', '-', 'P', ';', '/', '[', ']', '\'', '='], color: 'bg-rose-500' },
  ];

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg p-6 max-w-2xl w-full mx-4">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-lg font-bold text-gray-800">手指映射图</h3>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-gray-700 text-xl"
          >
            ×
          </button>
        </div>
        <div className="grid grid-cols-2 gap-3">
          {fingerColors.map((item) => (
            <div key={item.finger} className="flex items-center gap-3 p-2 bg-gray-50 rounded">
              <div className={`w-4 h-4 rounded-full ${item.color}`} />
              <span className="text-sm text-gray-700 flex-1">{item.finger}</span>
              <div className="flex gap-1">
                {item.keys.map((key) => (
                  <span
                    key={key}
                    className={`px-2 py-1 text-xs rounded text-white ${item.color}`}
                  >
                    {key}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default FingerGuide;
