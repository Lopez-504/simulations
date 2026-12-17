import { useEffect, useState } from "react";
import Plot from "react-plotly.js";
import './plotlyChart.css' 

export default function PlotlyChart({ jsonUrl }) {
  const [fig, setFig] = useState(null);

  useEffect(() => {
    fetch(jsonUrl)
      .then((res) => res.json())
      .then((data) => setFig(data));
  }, [jsonUrl]);

  if (!fig) return <p>Loading plot...</p>;

  return (
    <div className="plot">
    <h2>4 seasons interactive chart</h2>
    <Plot
      data={fig.data}
      layout={{
        ...fig.layout,
        autosize: true,
        // Drop fixed Python dimensions so CSS/container controls size
        width: undefined,
        height: undefined,
      }}
      useResizeHandler={true}
      style={{ width: "100%", height: "550px"}}
      config={{ responsive: true, displaylogo: false }}
    />
    </div>
  );
}