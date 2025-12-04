import { BetaAnalyticsDataClient } from "@google-analytics/data";

const client = new BetaAnalyticsDataClient({
  credentials: {
    client_email: process.env.GOOGLE_CLIENT_EMAIL,
    private_key: process.env.GOOGLE_PRIVATE_KEY?.replace(/\\n/g, "\n"),
  },
});

export async function fetchSegments() {
  const [response] = await client.runReport({
    property: `properties/${process.env.GA_PROPERTY_ID}`,
    dateRanges: [{ startDate: "2025-11-01", endDate: "2025-11-30" }], // ← ここを必須で入れる
    dimensions: [{ name: "deviceCategory" }, { name: "country" }],
    metrics: [{ name: "activeUsers" }],
  });

  return response;
}
