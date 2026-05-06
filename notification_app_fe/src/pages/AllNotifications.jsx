import React, { useEffect, useState } from "react";
import { fetchNotifications } from "../services/api";
import NotificationCard from "../components/NotificationCard";
import Loader from "../components/Loader";

const AllNotifications = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [type, setType] = useState("");
  const [page, setPage] = useState(1);
  const [readMap, setReadMap] = useState({});

  useEffect(() => {
    const loadData = async () => {
      setLoading(true);
      const res = await fetchNotifications(`?page=${page}&notification_type=${type}`);
      setData(res.notifications);
      setLoading(false);
    };

    loadData();
  }, [page, type]);

  const toggleRead = (id) => {
    setReadMap((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  if (loading) return <Loader />;

  return (
    <div>
      <h2>All Notifications</h2>

      <select onChange={(e) => setType(e.target.value)}>
        <option value="">All</option>
        <option value="Event">Event</option>
        <option value="Result">Result</option>
        <option value="Placement">Placement</option>
      </select>

      {data.map((item) => (
        <NotificationCard
          key={item.ID}
          item={item}
          isRead={readMap[item.ID]}
          toggleRead={toggleRead}
        />
      ))}

      <button onClick={() => setPage((p) => p + 1)}>Next Page</button>
    </div>
  );
};

export default AllNotifications;