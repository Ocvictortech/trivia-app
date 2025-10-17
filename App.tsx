
import React, { useState, useCallback } from 'react';
import { GameState, GameSettings, Question } from './types';
import SetupScreen from './components/SetupScreen';
import QuizScreen from './components/QuizScreen';
import ResultsScreen from './components/ResultsScreen';
import LoadingSpinner from './components/LoadingSpinner';
import { generateTriviaQuestions } from './services/geminiService';

const App: React.FC = () => {
  const [gameState, setGameState] = useState<GameState>(GameState.SETUP);
  const [questions, setQuestions] = useState<Question[]>([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [error, setError] = useState<string | null>(null);

  const handleStartGame = useCallback(async (settings: GameSettings) => {
    setGameState(GameState.LOADING);
    setError(null);
    try {
      const fetchedQuestions = await generateTriviaQuestions(
        settings.subjects,
        settings.difficulty,
        settings.numQuestions
      );
      if (fetchedQuestions.length > 0) {
        setQuestions(fetchedQuestions);
        setCurrentQuestionIndex(0);
        setScore(0);
        setGameState(GameState.PLAYING);
      } else {
        throw new Error("No questions were generated. Please try different settings.");
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "An unknown error occurred.");
      setGameState(GameState.SETUP);
    }
  }, []);

  const handleAnswer = useCallback((isCorrect: boolean) => {
    if (isCorrect) {
      setScore((prev) => prev + 1);
    }
    const nextQuestionIndex = currentQuestionIndex + 1;
    if (nextQuestionIndex < questions.length) {
      setCurrentQuestionIndex(nextQuestionIndex);
    } else {
      setGameState(GameState.RESULTS);
    }
  }, [currentQuestionIndex, questions.length]);

  const handlePlayAgain = useCallback(() => {
    setGameState(GameState.SETUP);
    setQuestions([]);
  }, []);

  const renderContent = () => {
    switch (gameState) {
      case GameState.SETUP:
        return (
          <>
            {error && <div className="bg-red-800 text-white text-center p-4 rounded-lg mb-4">{error}</div>}
            <SetupScreen onStartGame={handleStartGame} />
          </>
        );
      case GameState.LOADING:
        return <LoadingSpinner />;
      case GameState.PLAYING:
        return (
          <QuizScreen
            question={questions[currentQuestionIndex]}
            questionNumber={currentQuestionIndex + 1}
            totalQuestions={questions.length}
            onAnswer={handleAnswer}
          />
        );
      case GameState.RESULTS:
        return <ResultsScreen score={score} totalQuestions={questions.length} onPlayAgain={handlePlayAgain} />;
      default:
        return <SetupScreen onStartGame={handleStartGame} />;
    }
  };

  return (
    <main className="min-h-screen flex items-center justify-center p-4 bg-zinc-900">
      {renderContent()}
    </main>
  );
};

export default App;
