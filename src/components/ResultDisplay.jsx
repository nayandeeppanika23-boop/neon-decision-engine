export default function ResultDisplay({

  result

}) {

  return (

    <div className="resultBox">

      <div className="resultLabel">

        RESULT

      </div>

      <div className="resultText">

        {result}

      </div>

    </div>
  );
}