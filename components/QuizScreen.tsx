
import React, { useState, useEffect } from 'react';
import { Question } from '../types';
import Button from './Button';

interface QuizScreenProps {
  question: Question;
  questionNumber: number;
  totalQuestions: number;
  onAnswer: (isCorrect: boolean) => void;
}

const QuizScreen: React.FC<QuizScreenProps> = ({ question, questionNumber, totalQuestions, onAnswer }) => {
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);

  useEffect(() => {
    setSelectedAnswer(null);
    setIsAnswered(false);
  }, [question]);

  const handleAnswerClick = (option: string) => {
    if (isAnswered) return;

    const isCorrect = option === question.correctAnswer;
    setSelectedAnswer(option);
    setIsAnswered(true);

    setTimeout(() => {
      onAnswer(isCorrect);
    }, 1200); // Wait for feedback animation before moving to the next question
  };

  const getButtonClass = (option: string) => {
    if (!isAnswered) {
      return 'bg-zinc-800 text-green-400 border-green-800 hover:bg-zinc-700 hover:border-green-600';
    }
    if (option === question.correctAnswer) {
      return 'bg-green-500 text-white border-green-300 animate-pulse';
    }
    if (option === selectedAnswer && option !== question.correctAnswer) {
      return 'bg-red-600 text-white border-red-400';
    }
    return 'bg-zinc-800 text-green-400 border-green-800 opacity-50';
  };

  return (
    <div className="w-full max-w-4xl mx-auto p-4 md:p-8 space-y-8 flex flex-col justify-center min-h-screen">
      <div className="text-center">
        <p className="text-2xl text-green-300">Question {questionNumber} / {totalQuestions}</p>
        <h2 className="text-3xl md:text-4xl mt-2 text-white">{question.question}</h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {question.options.map((option, index) => (
          <button
            key={index}
            onClick={() => handleAnswerClick(option)}
            disabled={isAnswered}
            className={`p-5 text-2xl rounded-lg border-4 transition-all duration-300 disabled:cursor-not-allowed transform active:scale-95 ${getButtonClass(option)}`}
          >
            {option}
          </button>
        ))}
      </div>
    </div>
  );
};

export default QuizScreen;
