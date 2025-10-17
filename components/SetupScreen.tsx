
import React, { useState } from 'react';
import { GameSettings, Difficulty } from '../types';
import { SUBJECTS } from '../constants';
import Button from './Button';
import Checkbox from './Checkbox';

interface SetupScreenProps {
  onStartGame: (settings: GameSettings) => void;
}

const SetupScreen: React.FC<SetupScreenProps> = ({ onStartGame }) => {
  const [selectedSubjects, setSelectedSubjects] = useState<string[]>([]);
  const [difficulty, setDifficulty] = useState<Difficulty>(Difficulty.EASY);
  const [numQuestions, setNumQuestions] = useState<number>(5);
  const [error, setError] = useState<string>('');

  const handleSubjectToggle = (subject: string) => {
    setSelectedSubjects((prev) =>
      prev.includes(subject)
        ? prev.filter((s) => s !== subject)
        : [...prev, subject]
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (selectedSubjects.length === 0) {
      setError('Please select at least one subject.');
      return;
    }
    if (numQuestions < 1 || numQuestions > 20) {
      setError('Number of questions must be between 1 and 20.');
      return;
    }
    setError('');
    onStartGame({
      subjects: selectedSubjects,
      difficulty,
      numQuestions,
    });
  };

  return (
    <div className="w-full max-w-4xl mx-auto p-4 md:p-8 space-y-8">
      <div className="text-center">
        <h1 className="font-press-start text-4xl md:text-5xl text-green-500 drop-shadow-[0_4px_0_#15803d]">NAIJA TRIVIA QUEST</h1>
      </div>

      <form onSubmit={handleSubmit} className="space-y-8 p-6 bg-zinc-800/50 border-4 border-zinc-700 rounded-xl">
        {/* Subjects Section */}
        <div>
          <h2 className="text-3xl mb-4 text-green-300 border-b-4 border-zinc-700 pb-2">1. CHOOSE SUBJECTS</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 max-h-96 overflow-y-auto p-2 bg-zinc-900 rounded-lg">
            {SUBJECTS.map((subject) => (
              <Checkbox
                key={subject}
                label={subject}
                checked={selectedSubjects.includes(subject)}
                onChange={() => handleSubjectToggle(subject)}
              />
            ))}
          </div>
        </div>

        {/* Difficulty Section */}
        <div>
          <h2 className="text-3xl mb-4 text-green-300 border-b-4 border-zinc-700 pb-2">2. SELECT DIFFICULTY</h2>
          <div className="grid grid-cols-3 gap-4">
            {(Object.values(Difficulty)).map(level => (
              <button
                type="button"
                key={level}
                onClick={() => setDifficulty(level)}
                className={`p-4 text-xl uppercase rounded-lg border-4 transition-all duration-150 focus:outline-none ${
                  difficulty === level
                    ? 'bg-green-600 text-zinc-900 border-green-400 scale-105 shadow-lg'
                    : 'bg-zinc-800 text-green-400 border-zinc-700 hover:bg-zinc-700'
                }`}
              >
                {level}
              </button>
            ))}
          </div>
        </div>

        {/* Number of Questions Section */}
        <div>
          <h2 className="text-3xl mb-4 text-green-300 border-b-4 border-zinc-700 pb-2">3. NUMBER OF QUESTIONS</h2>
          <input
            type="number"
            min="1"
            max="20"
            value={numQuestions}
            onChange={(e) => setNumQuestions(parseInt(e.target.value, 10))}
            className="w-full text-center text-3xl p-4 bg-zinc-900 border-4 border-zinc-700 rounded-lg focus:outline-none focus:border-green-500 text-white"
          />
        </div>

        {error && <p className="text-center text-red-400 text-xl animate-pulse">{error}</p>}

        <Button type="submit">Start Quest!</Button>
      </form>
    </div>
  );
};

export default SetupScreen;
