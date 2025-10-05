import React from 'react';

const Loader = ({ message = 'Loading...', size = 'md' }) => {
  let spinnerSize = 'w-8 h-8';
  let textSize = 'text-lg';

  switch (size) {
    case 'sm':
      spinnerSize = 'w-6 h-6';
      textSize = 'text-md';
      break;
    case 'lg':
      spinnerSize = 'w-12 h-12';
      textSize = 'text-xl';
      break;
    case 'md':
    default:
      spinnerSize = 'w-8 h-8';
      textSize = 'text-lg';
      break;
  }

  return (
    <div className="flex flex-col items-center justify-center p-4">
      <div
        className={`border-4 border-solid border-blue-500 border-t-transparent rounded-full animate-spin ${spinnerSize}`}
      ></div>
      <p className={`mt-3 text-gray-600 ${textSize}`}>{message}</p>
    </div>
  );
};

export default Loader;