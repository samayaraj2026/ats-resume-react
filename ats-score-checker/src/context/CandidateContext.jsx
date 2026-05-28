import { createContext, useState, useEffect } from "react";
import { evaluateCandidate } from "../utils/scoringHelpers";

export const CandidateContext = createContext();

export const CandidateProvider = ({ children }) => {

  const [candidates, setCandidates2] = useState(() => {
    const stored = localStorage.getItem("candidates");
    return stored ? JSON.parse(stored) : [];
  });

  useEffect(() => {
    localStorage.setItem("candidates", JSON.stringify(candidates));
  }, [candidates]);

  const setCandidates = (newList) => {
    const withEval = newList.map((c) => ({
      ...c,
      evaluation: evaluateCandidate(c),  
    }));
    setCandidates2(withEval);
  };

console.log("candidateslist-->",candidates);


  return (
    <CandidateContext.Provider value={{ candidates, setCandidates }}>
      {children}
    </CandidateContext.Provider>
  );
};
