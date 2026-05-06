import React from "react";

const Navbar = ({ setPage }) => {
  return (
    <div style={{ marginBottom: "20px" }}>
      <button onClick={() => setPage("all")}>All Notifications</button>
      <button onClick={() => setPage("priority")}>Priority Inbox</button>
    </div>
  );
};

export default Navbar;