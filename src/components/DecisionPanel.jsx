export default function DecisionPanel({

  decisions,
  setDecisions

}) {

  const updateDecision = (index, value) => {

    const updated = [...decisions];

    updated[index] = value;

    setDecisions(updated);
  };

  const addDecision = () => {

    if(decisions.length >= 6) return;

    setDecisions([
      ...decisions,
      ""
    ]);
  };

  return (

    <div className="decisionPanel">

      <div className="panelTitle">

        DECISION ENGINE

      </div>

      {

        decisions.map((item, index) => (

          <input
            key={index}
            value={item}
            placeholder={`OPTION ${index + 1}`}
            onChange={(e) =>
              updateDecision(index, e.target.value)
            }
          />

        ))

      }

      {

        decisions.length < 6 && (

          <button
            className="addOption"
            onClick={addDecision}
          >

            + ADD OPTION

          </button>

        )

      }

    </div>
  );
}