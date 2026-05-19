export default function ReactorCore({

  generateDecision,
  loading

}) {

  return (

    <div
      className={`reactor ${loading ? "active" : ""}`}
      onClick={generateDecision}
    >

      <div className="ring ring1"></div>
      <div className="ring ring2"></div>
      <div className="ring ring3"></div>

      <div className="coreTriangle"></div>

    </div>
  );
}