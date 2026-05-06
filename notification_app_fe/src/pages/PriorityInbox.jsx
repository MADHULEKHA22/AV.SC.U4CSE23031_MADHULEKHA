import React, { useEffect, useState } from "react";
import { fetchNotifications } from "../services/api";
import { getTopNotifications } from "../utils/priority";
import NotificationCard from "../components/NotificationCard";

const PriorityInbox = () => {
  const [data, setData] = useState([]);
  const [readMap, setReadMap] = useState({});

  useEffect(() => {
    const load = async () => {
      const res = await fetchNotifications();
      const top = getTopNotifications(res.notifications, 10);
      setData(top);
    };

    load();
  }, []);

  const toggleRead = (id) => {
    setReadMap((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div>
      <h2>Priority Inbox</h2>

      {data.map((item) => (
        <NotificationCard
          key={item.ID}
          item={item}
          isRead={readMap[item.ID]}
          toggleRead={toggleRead}
        />
      ))}
    </div>
  );
};

export default PriorityInbox;