"use client";

import React from "react";

interface Candidate {
  id: number;
  name: string;
  voteCount: number;
}

interface CandidateListProps {
  candidates: Candidate[];
  winnerId?: number;
}

export const CandidateList: React.FC<CandidateListProps> = ({ candidates, winnerId }) => {
  const totalVotes = candidates.reduce((sum, c) => sum + c.voteCount, 0);

  return (
    <div className="space-y-4">
      {candidates.map((candidate) => {
        const percentage = totalVotes > 0 ? (candidate.voteCount / totalVotes) * 100 : 0;
        const isWinner = totalVotes > 0 && winnerId === candidate.id;

        return (
          <div
            key={candidate.id}
            className={`card p-6 ${isWinner ? "border-amber-200 bg-amber-50/60" : ""}`}
          >
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-3">
                <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100">{candidate.name}</h3>
                {isWinner && (
                  <span className="pill border-amber-200 bg-amber-50/80 text-amber-900">
                    Winner
                  </span>
                )}
              </div>
              <div className="text-right">
                <p className="text-2xl font-bold text-primary-700 dark:text-primary-300">{candidate.voteCount}</p>
                <p className="text-sm text-slate-600">votes</p>
              </div>
            </div>
            <div className="w-full bg-slate-200/70 rounded-full h-3">
              <div
                className={`h-3 rounded-full ${isWinner ? "bg-amber-400" : "bg-primary-600"}`}
                style={{ width: `${percentage}%` }}
              ></div>
            </div>
            <p className="text-sm text-slate-600 mt-2">{percentage.toFixed(1)}% of total votes</p>
          </div>
        );
      })}
    </div>
  );
};
