
import React from 'react';
import Button from './Button';

interface ResultsScreenProps {
  score: number;
  totalQuestions: number;
  onPlayAgain: () => void;
}

const ResultsScreen: React.FC<ResultsScreenProps> = ({ score, totalQuestions, onPlayAgain }) => {
  const getResultMessage = () => {
    const percentage = (score / totalQuestions) * 100;
    if (percentage === 100) return "Perfect Score! Genius!";
    if (percentage >= 80) return "Excellent Work!";
    if (percentage >= 50) return "Good Job, Keep It Up!";
    return "Nice Try, Better Luck Next Time!";
  };

  return (
    <div className="w-full max-w-2xl mx-auto p-8 space-y-8 text-center bg-zinc-800/50 border-4 border-zinc-700 rounded-xl">
      <h1 className="font-press-start text-4xl text-green-500">QUEST COMPLETE</h1>
      <p className="text-3xl text-green-300">{getResultMessage()}</p>
      <div className="text-6xl font-bold text-white bg-zinc-900 p-8 rounded-lg border-4 border-green-500">
        {score} <span className="text-4xl text-green-400">/ {totalQuestions}</span>
      </div>
      <Button onClick={onPlayAgain}>Play Again</Button>
    </div>
  );
};

export default ResultsScreen;
