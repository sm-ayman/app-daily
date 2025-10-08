const getStoredApps = () => {
  const storedAppsSTR = localStorage.getItem("installedApps");
  return storedAppsSTR ? JSON.parse(storedAppsSTR) : [];
};

const addToAppDB = (appId) => {
  const storedApps = getStoredApps();

  if (!storedApps.includes(appId)) {
    storedApps.push(appId);
    localStorage.setItem("installedApps", JSON.stringify(storedApps));
  }
};

const removeFromAppDB = (appId) => {
  let storedApps = getStoredApps();
  storedApps = storedApps.filter((id) => id !== appId);
  localStorage.setItem("installedApps", JSON.stringify(storedApps));
};

const clearAppDB = () => {
  localStorage.removeItem("installedApps");
};

export { addToAppDB, getStoredApps, removeFromAppDB, clearAppDB };
