"use client";

import React, { useState } from "react";

// Matches Section Component
const MatchesSection = () => {
  const [activeTab, setActiveTab] = useState("Live");
  const [activeSport, setActiveSport] = useState("Football");

  const sports = [
    { name: "Football", icon: "/icons/football.png", active: true },
    { name: "Basketball", icon: "/icons/basketball.png", active: false },
    { name: "Hockey", icon: "/icons/hockey.png", active: false },
    { name: "Tennis", icon: "/icons/tennis.png", active: false },
    { name: "Volleyball", icon: "/icons/volleyball.png", active: false },
  ];

  const matches = [
    {
      id: 1,
      time: "22:14",
      status: "H1",
      homeTeam: "Manchester United",
      awayTeam: "Chelsea",
      homeScore: 6,
      awayScore: 0,
      homeOdds: "1.001",
      drawOdds: "1.001",
      awayOdds: "250.00",
    },
    {
      id: 2,
      time: "22:14",
      status: "H1",
      homeTeam: "Manchester United",
      awayTeam: "Chelsea",
      homeScore: 5,
      awayScore: 0,
      homeOdds: "1.001",
      drawOdds: "1.001",
      awayOdds: "250.00",
    },
  ];

  const laLigaMatches = [
    {
      id: 3,
      time: "22:14",
      status: "H1",
      homeTeam: "Manchester United",
      awayTeam: "Chelsea",
      homeScore: 5,
      awayScore: 0,
      homeOdds: "1.001",
      drawOdds: "1.001",
      awayOdds: "250.00",
    },
    {
      id: 4,
      time: "22:14",
      status: "H1",
      homeTeam: "Manchester United",
      awayTeam: "Chelsea",
      homeScore: 6,
      awayScore: 0,
      homeOdds: "1.001",
      drawOdds: "1.001",
      awayOdds: "250.00",
    },
    {
      id: 5,
      time: "22:14",
      status: "H1",
      homeTeam: "Manchester United",
      awayTeam: "Chelsea",
      homeScore: 6,
      awayScore: 0,
      homeOdds: "1.001",
      drawOdds: "1.001",
      awayOdds: "250.00",
    },
  ];

  return (
    <div className="rounded-xl overflow-hidden shadow-2xl">
      {/* Header with Matches/Live/Upcoming tabs */}
      <div className="flex justify-between items-center p-6 border-b border-white/10 bg-[#323738]">
        <div className="flex gap-8">
          {["Matches", "Live", "Upcoming"].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`text-2xl font-bold pb-1 border-b-2 transition-all duration-300 ${
                tab === "Matches"
                  ? "text-white border-transparent text-3xl"
                  : tab === "Live"
                  ? "text-white border-white-400 hover:border-white"
                  : "text-white/60 border-transparent hover:border-white hover:text-white"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      {/* Sports Navigation */}
      <div className="flex items-center gap-4 p-6 border-b border-white/10 flex-wrap bg-[#232626]">
        {sports.map((sport) => (
          <button
            key={sport.name}
            onClick={() => setActiveSport(sport.name)}
            className={`flex items-center gap-2 px-4 py-2 rounded-full border transition-all duration-300 text-sm font-medium ${
              sport.name === activeSport
                ? "bg-[#007BFF] border-[#007BFF] text-white"
                : "border-white/30 text-white hover:bg-[#007BFF]/20"
            }`}
          >
            <img
              src={sport.icon}
              alt={sport.name}
              className="w-4 h-4 object-contain"
            />
            {sport.name}
          </button>
        ))}
        <div className="ml-auto flex items-center gap-2 text-white/80">
          <span className="text-sm font-medium">More</span>
          <div className="flex flex-col gap-1">
            <div className="w-4 h-0.5 bg-white/80"></div>
            <div className="w-4 h-0.5 bg-white/80"></div>
            <div className="w-4 h-0.5 bg-white/80"></div>
          </div>
        </div>
      </div>

      {/* English Premier League Section */}
      <div className="bg-[#323738]">
        <div className="flex items-center justify-between px-6 py-4">
          <div className="flex items-center gap-3">
            <img
              src="/flags/england.png"
              alt="England"
              className="w-5 h-5 rounded-full object-cover"
            />
            <span className="text-white font-semibold">
              English Premier League
            </span>
          </div>
          <div className="flex gap-2 text-sm font-medium text-white/80 justify-center min-w-[210px]">
            <span className="min-w-[60px] text-center">Home</span>
            <span className="min-w-[60px] text-center">Draw</span>
            <span className="min-w-[70px] text-center">Away</span>
          </div>
        </div>

        {/* Match Rows */}
        {matches.map((match, index) => (
          <div
            key={match.id}
            className="flex items-center px-6 py-4 border-b border-white/5 hover:bg-white/5 transition-colors bg-[#292D2E]"
          >
            {/* Time and Status */}
            <div className="w-16 flex flex-col text-sm">
              <span className="text-white-400 font-bold">{match.time}</span>
              <span className="text-white/60">{match.status}</span>
            </div>

            {/* Teams and Scores */}
            <div className="flex-1 mx-4">
              <div className="flex items-center justify-between mb-1">
                <div className="flex items-center gap-2">
                  <img
                    src="/teams/manchester-united.png"
                    alt="Manchester United"
                    className="w-4 h-4 rounded-full object-cover"
                  />
                  <span className="text-white font-medium">
                    {match.homeTeam}
                  </span>
                </div>
                <span className="text-white font-bold text-lg">
                  {match.homeScore}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <img
                    src="/teams/chelsea.png"
                    alt="Chelsea"
                    className="w-4 h-4 rounded-full object-cover"
                  />
                  <span className="text-white font-medium">
                    {match.awayTeam}
                  </span>
                </div>
                <span className="text-white font-bold text-lg">
                  {match.awayScore}
                </span>
              </div>
            </div>

            {/* Betting Odds - Centered */}
            <div className="flex gap-2 justify-center min-w-[210px]">
              <button className="px-4 py-2 bg-[#3A4142] hover:bg-[#4A5152] text-white font-semibold rounded transition-colors min-w-[60px] text-sm">
                {match.homeOdds}
              </button>
              <button className="px-4 py-2 bg-[#3A4142] hover:bg-[#4A5152] text-white font-semibold rounded transition-colors min-w-[60px] text-sm">
                {match.drawOdds}
              </button>
              <button className="px-4 py-2 bg-[#3A4142] hover:bg-[#4A5152] text-white font-semibold rounded transition-colors min-w-[70px] text-sm">
                {match.awayOdds}
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Spanish La Liga Section */}
      <div className="bg-[#323738]">
        <div className="flex items-center justify-between px-6 py-4">
          <div className="flex items-center gap-3">
            <img
              src="/flags/spain.png"
              alt="Spain"
              className="w-5 h-5 rounded-full object-cover"
            />
            <span className="text-white font-semibold">Spanish La Liga</span>
          </div>
          <div className="flex gap-2 text-sm font-medium text-white/80 justify-center min-w-[210px]">
            <span className="min-w-[60px] text-center">Home</span>
            <span className="min-w-[60px] text-center">Draw</span>
            <span className="min-w-[70px] text-center">Away</span>
          </div>
        </div>

        {/* La Liga Match Rows */}
        {laLigaMatches.map((match, index) => (
          <div
            key={match.id}
            className="flex items-center px-6 py-4 border-b border-white/5 hover:bg-white/5 transition-colors bg-[#292D2E]"
          >
            {/* Time and Status */}
            <div className="w-16 flex flex-col text-sm">
              <span className="text-white-400 font-bold">{match.time}</span>
              <span className="text-white/60">{match.status}</span>
            </div>

            {/* Teams and Scores */}
            <div className="flex-1 mx-4">
              <div className="flex items-center justify-between mb-1">
                <div className="flex items-center gap-2">
                  <img
                    src="/teams/manchester-united.png"
                    alt="Manchester United"
                    className="w-4 h-4 rounded-full object-cover"
                  />
                  <span className="text-white font-medium">
                    {match.homeTeam}
                  </span>
                </div>
                <span className="text-white font-bold text-lg">
                  {match.homeScore}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <img
                    src="/teams/chelsea.png"
                    alt="Chelsea"
                    className="w-4 h-4 rounded-full object-cover"
                  />
                  <span className="text-white font-medium">
                    {match.awayTeam}
                  </span>
                </div>
                <span className="text-white font-bold text-lg">
                  {match.awayScore}
                </span>
              </div>
            </div>

            {/* Betting Odds - Centered */}
            <div className="flex gap-2 justify-center min-w-[210px]">
              <button className="px-4 py-2 bg-[#3A4142] hover:bg-[#4A5152] text-white font-semibold rounded transition-colors min-w-[60px] text-sm">
                {match.homeOdds}
              </button>
              <button className="px-4 py-2 bg-[#3A4142] hover:bg-[#4A5152] text-white font-semibold rounded transition-colors min-w-[60px] text-sm">
                {match.drawOdds}
              </button>
              <button className="px-4 py-2 bg-[#3A4142] hover:bg-[#4A5152] text-white font-semibold rounded transition-colors min-w-[70px] text-sm">
                {match.awayOdds}
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Footer */}
      <div className="flex justify-end items-center p-6 bg-[#232626]">
        <button className="flex items-center gap-2 text-white/80 hover:text-white transition-colors">
          <span className="font-medium">All Live Events 115</span>
          <svg
            className="w-4 h-4"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M9 5l7 7-7 7"
            />
          </svg>
        </button>
      </div>
    </div>
  );
};

export default function HomePage() {
  return (
    <main className="bg-[#232626] text-white min-h-screen p-4 space-y-12">
      {/* Hero Section */}
      <section className="bg-[#3A434B] rounded-xl p-8 text-center shadow-lg">
        <h1 className="text-4xl font-bold mb-4">Welcome to Haven Betting</h1>
        <p className="text-gray-300 max-w-2xl mx-auto">
          Your ultimate platform for sports betting, casino, and more.
        </p>
      </section>

      {/* Lottery Section */}
      <section>
        <h2 className="text-2xl font-semibold mb-4 flex items-center gap-2">
          <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
            <path d="M12 2L13.09 8.26L20 9L13.09 9.74L12 16L10.91 9.74L4 9L10.91 8.26L12 2Z" />
          </svg>
          Lottery
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[1, 2, 3, 4].map((_, i) => (
            <div key={i} className="bg-[#2A2A2A] p-4 rounded-lg">
              <h3 className="text-lg font-bold">Draw {i + 1}</h3>
              <p className="text-sm mt-2">Jackpot: $1,000,000</p>
            </div>
          ))}
        </div>
      </section>

      {/* Enhanced Matches Section */}
      <section>
        <h2 className="text-2xl font-semibold mb-4 flex items-center gap-2">
          <svg
            className="w-6 h-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <circle cx="12" cy="12" r="10" />
            <path d="M8 14s1.5 2 4 2 4-2 4-2" />
            <line x1="9" x2="9.01" y1="9" y2="9" />
            <line x1="15" x2="15.01" y1="9" y2="9" />
          </svg>
          Sports Matches
        </h2>
        <MatchesSection />
      </section>
    </main>
  );
}