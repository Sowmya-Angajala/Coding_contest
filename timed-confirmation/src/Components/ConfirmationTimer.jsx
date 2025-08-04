import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const ConfirmationTimer = () => {
  const [showConfirmation, setShowConfirmation] = useState(false);
  const [timer, setTimer] = useState(10);
  const navigate = useNavigate();

  useEffect(() => {
    let interval = null;
    if (showConfirmation && timer > 0) {
      interval = setInterval(() => {
        setTimer((prev) => prev - 1);
      }, 1000);
    } else if (timer === 0) {
      handleReset();
    }
    return () => clearInterval(interval);
  }, [showConfirmation, timer]);

  const handleFetchClick = () => {
    setShowConfirmation(true);
    setTimer(10);
  };

  const handleYesClick = () => {
    navigate('/data');
  };

  const handleNoClick = () => {
    handleReset();
  };

  const handleReset = () => {
    setShowConfirmation(false);
    setTimer(10);
  };

  return (
    <div className="flex flex-col items-center justify-center h-screen">
      {!showConfirmation ? (
        <button
          className="bg-blue-500 text-white px-4 py-2 rounded"
          onClick={handleFetchClick}
        >
          Fetch Data
        </button>
      ) : (
        <div className="text-center">
          <p className="mb-4 text-xl">Are you sure you want to fetch the data?</p>
          <div className="text-3xl font-bold mb-4" style={{ color: timer > 5 ? 'green' : 'red' }}>
            {timer}
          </div>
          <div className="space-x-4">
            <button
              className="bg-green-500 text-white px-4 py-2 rounded"
              onClick={handleYesClick}
            >
              Yes
            </button>
            <button
              className="bg-red-500 text-white px-4 py-2 rounded"
              onClick={handleNoClick}
            >
              No
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default ConfirmationTimer;
