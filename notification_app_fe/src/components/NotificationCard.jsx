import React from "react";

const NotificationCard = ({ item, isRead, toggleRead }) => {
  return (
    <div className={`card ${isRead ? "read" : ""}`}>
      <h3>{item.Type}</h3>
      <p>{item.Message}</p>
      <small>{item.Timestamp}</small>

      <button onClick={() => toggleRead(item.ID)}>
        {isRead ? "Mark Unread" : "Mark Read"}
      </button>
    </div>
  );
};

export default NotificationCard;