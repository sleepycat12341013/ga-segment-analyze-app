"use client";
import { useState } from "react";

export default function SegmentsPage() {
  // ダミーデータ（本番では API から取得）
  const dummyData = {
    dimensionHeaders: [{ name: "deviceCategory" }, { name: "country" }],
    metricHeaders: [{ name: "activeUsers", type: "TYPE_INTEGER" }],
    rows: [
      { dimensionValues: ["mobile", "Japan"], metricValues: ["120"] },
      { dimensionValues: ["desktop", "Japan"], metricValues: ["80"] },
      { dimensionValues: ["tablet", "Japan"], metricValues: ["15"] },
    ],
  };

  const [data, setData] = useState(dummyData);

  return (
    <div style={{ padding: "2rem", fontFamily: "sans-serif" }}>
      <h1>User Segment</h1>

      {/* テーブルで表示 */}
      <table
        style={{ borderCollapse: "collapse", marginTop: "1rem", width: "100%" }}
      >
        <thead>
          <tr>
            {data.dimensionHeaders.map((d) => (
              <th
                key={d.name}
                style={{ border: "1px solid #ccc", padding: "0.5rem" }}
              >
                {d.name}
              </th>
            ))}
            {data.metricHeaders.map((m) => (
              <th
                key={m.name}
                style={{ border: "1px solid #ccc", padding: "0.5rem" }}
              >
                {m.name}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {data.rows.map((row, i) => (
            <tr key={i}>
              {row.dimensionValues.map((v, j) => (
                <td
                  key={j}
                  style={{ border: "1px solid #ccc", padding: "0.5rem" }}
                >
                  {v}
                </td>
              ))}
              {row.metricValues.map((v, j) => (
                <td
                  key={j}
                  style={{ border: "1px solid #ccc", padding: "0.5rem" }}
                >
                  {v}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
