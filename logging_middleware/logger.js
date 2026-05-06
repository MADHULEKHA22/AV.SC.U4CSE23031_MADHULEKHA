const LOG_API = "http://20.207.122.201/evaluation-service/logs";

export const Log = async (stack, level, pkg, message) => {
  const logData = {
    stack: stack.toLowerCase(),
    level: level.toLowerCase(),
    package: pkg.toLowerCase(),
    message
  };

  try {
    const res = await fetch(LOG_API, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(logData)
    });

    if (!res.ok) throw new Error("Logging API failed");

    console.log("Log sent:", logData);
  } catch (err) {
    // Fallback (VERY IMPORTANT)
    console.warn("Logging failed, using console:", logData);
  }
};