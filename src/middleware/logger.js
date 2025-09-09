// src/middleware/logger.js

export async function Log(stack, level, pkg, message) {
  const API_URL = "http://20.244.56.144/evaluation-service/logs";
  const allowedStacks = ["frontend"];
  const allowedLevels = ["debug", "info", "warn", "error", "fatal"];
  const allowedPackages = [
    "api", "component", "hook", "page", "state", "style",
    "auth", "config", "middleware", "utils"
  ];

  if (
    !allowedStacks.includes(stack) ||
    !allowedLevels.includes(level) ||
    !allowedPackages.includes(pkg)
  ) {
    return;
  }

  try {
    const res = await fetch(API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ stack, level, package: pkg, message })
    });
    if (res.ok) {
      return await res.json(); 
    }
  } catch (error) {
    // No console.log in middleware
  }
}
