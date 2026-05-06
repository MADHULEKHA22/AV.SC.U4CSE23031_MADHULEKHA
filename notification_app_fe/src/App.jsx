import React, { useState } from "react";
import Navbar from "./components/Navbar";
import AllNotifications from "./pages/AllNotifications";
import PriorityInbox from "./pages/PriorityInbox";

function App() {
  const [page, setPage] = useState("all");

  return (
    <div style={{ padding: "20px" }}>
      <Navbar setPage={setPage} />

      {page === "all" ? <AllNotifications /> : <PriorityInbox />}
    </div>
  );
}

export default App;