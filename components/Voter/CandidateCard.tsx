"use client";

import React from "react";

interface CandidateCardProps {
  id: number;
  name: string;
  voteCount: number;
  onVote: (candidateId: number) => void;
  disabled?: boolean;
  isWinner?: boolean;
}

export const CandidateCard: React.FC<CandidateCardProps> = ({
  id,
  name,
  voteCount,
  onVote,
  disabled = false,
  isWinner = false,
}) => {
  return (
    <div
      className={`card card-hover p-6 ${
        isWinner ? "border-amber-200 bg-amber-50/60" : ""
      }`}
    >
      {isWinner && (
        <div className="flex items-center justify-center mb-2">
          <span className="pill border-amber-200 bg-amber-50/80 text-amber-900">
            Winner
          </span>
        </div>
      )}
      <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100 mb-2">{name}</h3>
      <div className="flex items-end justify-between mb-4">
        <p className="text-sm text-slate-600">Votes</p>
        <p className="text-2xl font-bold text-primary-700 dark:text-primary-300">{voteCount}</p>
      </div>
      <button
        onClick={() => onVote(id)}
        disabled={disabled}
        className={`w-full ${disabled ? "btn-secondary" : "btn-primary"}`}
      >
        Vote
      </button>
    </div>
  );
};
