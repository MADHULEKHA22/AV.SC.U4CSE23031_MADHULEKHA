const BASE_URL = "http://20.244.56.144/evaluation-service/notifications";

export const fetchNotifications = async (params = "") => {
  try {
    const res = await fetch(`${BASE_URL}${params}`);
    if (!res.ok) throw new Error("API failed");
    return await res.json();
  } catch (err) {
    if (!window.__apiErrorShown) {
      console.warn("API unavailable → using fallback data");
      window.__apiErrorShown = true;
    }

    return {
      notifications: [
        { ID: "1", Type: "Result", Message: "mid-sem", Timestamp: "2026-04-22 17:51:30" },
        { ID: "2", Type: "Placement", Message: "CSX Corporation hiring", Timestamp: "2026-04-22 17:51:18" },
        { ID: "3", Type: "Event", Message: "Farewell", Timestamp: "2026-04-22 17:51:06" },
        { ID: "4", Type: "Result", Message: "mid-sem", Timestamp: "2026-04-22 17:50:54" },
        { ID: "5", Type: "Result", Message: "project-review", Timestamp: "2026-04-22 17:50:42" },
        { ID: "6", Type: "Result", Message: "external", Timestamp: "2026-04-22 17:50:30" },
        { ID: "7", Type: "Result", Message: "project-review", Timestamp: "2026-04-22 17:50:18" },
        { ID: "8", Type: "Event", Message: "tech-fest", Timestamp: "2026-04-22 17:50:06" },
        { ID: "9", Type: "Result", Message: "project-review", Timestamp: "2026-04-22 17:49:54" },
        { ID: "10", Type: "Placement", Message: "Advanced Micro Devices Inc. hiring", Timestamp: "2026-04-22 17:49:42" }
      ]
    };
  }
};