"use client";

import React, { useState, useEffect } from "react";
import axios from "axios";
import { CandidateList } from "./CandidateList";
import { Loading } from "../Common/Loading";
import { ErrorMessage } from "../Common/ErrorMessage";
import { clearVotingWindow, formatMmSs, getVotingState } from "@/lib/utils/votingSession";
import { useToasts } from "@/contexts/ToastContext";

interface Candidate {
  id: number;
  name: string;
  voteCount: number;
}

export const ResultsDisplay: React.FC = () => {
  const [candidates, setCandidates] = useState<Candidate[]>([]);
  const [winner, setWinner] = useState<Candidate | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [tick, setTick] = useState(0);
  const { push } = useToasts();

  const fetchData = async () => {
    try {
      const candidatesRes = await axios.get("/api/candidates");
      setCandidates(candidatesRes.data.candidates);
    } catch (err: any) {
      setError(err.response?.data?.error || "Failed to fetch results");
    } finally {
      setLoading(false);
    }
  };

  const revealWinner = async () => {
    try {
      const voting = getVotingState();
      if (voting.endAt && voting.isActive) {
        push({
          type: "warning",
          title: "Voting still active",
          message: `Please wait ${formatMmSs(voting.remainingMs)} before revealing the winner.`,
          ttlMs: 7000,
        });
        return;
      }

      const res = await axios.get("/api/candidates/winner");
      const w = res.data as Candidate;
      setWinner(w && w.voteCount > 0 ? w : null);
      push({ type: "success", title: "Winner revealed", message: "Loaded the current winner from the contract." });
    } catch (err: any) {
      // 404 means no votes yet or no candidates; treat as "no winner"
      if (err?.response?.status === 404) {
        setWinner(null);
        push({ type: "info", title: "No winner yet", message: "No votes have been cast yet." });
        return;
      }
      push({
        type: "error",
        title: "Failed to fetch winner",
        message: err?.response?.data?.error || err?.message || "Unable to fetch winner.",
        ttlMs: 8000,
      });
    }
  };

  useEffect(() => {
    fetchData();
    // Refresh every 10 seconds
    const interval = setInterval(fetchData, 10000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const id = setInterval(() => setTick((x) => x + 1), 250);
    return () => clearInterval(id);
  }, []);

  const voting = getVotingState();

  if (loading) {
    return <Loading />;
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="heading">Live results</h1>
          <p className="subheading">Real-time tally from the smart contract.</p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          {voting.endAt && (
            <span className="pill">
              {voting.isActive ? `Voting ends in ${formatMmSs(voting.remainingMs)}` : "Voting ended"}
            </span>
          )}
          <button onClick={fetchData} className="btn-secondary">
            Refresh
          </button>
          <button
            onClick={revealWinner}
            className="btn-primary"
            disabled={Boolean(voting.endAt && voting.isActive)}
            title={voting.endAt && voting.isActive ? "Wait for the voting window to end" : "Fetch winner from contract"}
          >
            Reveal winner
          </button>
          {voting.endAt && (
            <button
              onClick={() => {
                clearVotingWindow();
                setTick((x) => x + 1);
                push({ type: "info", title: "Voting window cleared", message: "Timer removed (local only)." });
              }}
              className="btn-secondary"
            >
              Clear timer
            </button>
          )}
        </div>
      </div>

      {error && <ErrorMessage message={error} onDismiss={() => setError(null)} />}

      {candidates.length === 0 ? (
        <div className="card p-6">
          No candidates available yet.
        </div>
      ) : (
        <>
          {winner && (
            <div className="card p-6 border-amber-200 bg-amber-50/60">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <div className="pill border-amber-200 bg-amber-50/80 text-amber-900">Current Winner</div>
                  <p className="mt-2 text-xl font-bold text-slate-900 dark:text-slate-100">{winner.name}</p>
                </div>
                <div className="text-right">
                  <p className="text-3xl font-extrabold text-amber-700 dark:text-amber-300">{winner.voteCount}</p>
                  <p className="text-sm text-amber-900/70">votes</p>
                </div>
              </div>
            </div>
          )}
          <CandidateList candidates={candidates} winnerId={winner?.id} />
        </>
      )}
    </div>
  );
};
