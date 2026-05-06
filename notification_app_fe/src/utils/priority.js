const TYPE_WEIGHT = {
  Placement: 3,
  Event: 2,
  Result: 1
};

export const getTopNotifications = (data, limit = 10) => {
  return [...data]
    .sort((a, b) => {
      const wA = TYPE_WEIGHT[a.Type] || 0;
      const wB = TYPE_WEIGHT[b.Type] || 0;

      if (wB !== wA) return wB - wA;
      return new Date(b.Timestamp) - new Date(a.Timestamp);
    })
    .slice(0, limit);
};