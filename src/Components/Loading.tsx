import React from 'react';

const Loading = () => {
  const loadingStyle = {
    width: 'var(--gap)',
    height: 'var(--gap)',
    border: 'var(--gap-s) solid var(--color-2)',
    borderRadius: '50%',
    borderRightColor: 'var(--color-4)',
    animation: 'spin 1s infinite',
  };

  return (
    <div style={loadingStyle}>
      <style>
        {`
          @keyframes spin {
            to {
              transform: rotate(360deg);
            }
          }
        `}
      </style>
    </div>
  )
}

export default Loading;
