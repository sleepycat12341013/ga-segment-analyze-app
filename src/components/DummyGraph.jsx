import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from "recharts";
import dummyData from "@/data/dummyData.json";

export default function DummyGraph() {
  return (
    <LineChart width={600} height={300} data={dummyData}>
      <CartesianGrid stroke="#ccc" />
      <XAxis dataKey="date" />
      <YAxis />
      <Tooltip />
      <Line type="monotone" dataKey="users" stroke="#8884d8" />
      <Line type="monotone" dataKey="sessions" stroke="#82ca9d" />
    </LineChart>
  );
}
