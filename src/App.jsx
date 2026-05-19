import { useState } from "react";

import ReactorCore from "./components/ReactorCore";
import DecisionPanel from "./components/DecisionPanel";
import StatusPanel from "./components/StatusPanel";
import ResultDisplay from "./components/ResultDisplay";

import "./index.css";

export default function App() {

  const [decisions, setDecisions] = useState([
    "",
    ""
  ]);

  const [result, setResult] = useState("AWAITING INPUT");

  const [loading, setLoading] = useState(false);

  const generateDecision = () => {

    const valid =
      decisions.filter(d => d.trim() !== "");

    if(valid.length < 2){

      alert("ENTER AT LEAST 2 OPTIONS");

      return;
    }

    setLoading(true);

    setResult("ANALYZING");

    setTimeout(() => {

      const random =
        Math.floor(Math.random() * valid.length);

      setResult(valid[random]);

      setLoading(false);

    }, 2500);
  };

  return (

    <div className="app">

      <div className="noise"></div>

      <div className="layout">

        <DecisionPanel
          decisions={decisions}
          setDecisions={setDecisions}
        />

        <div className="centerPanel">

          <ReactorCore
            generateDecision={generateDecision}
            loading={loading}
          />

          <ResultDisplay
            result={result}
          />

        </div>

        <StatusPanel />

      </div>

    </div>
  );
}