// Deep Clone Function
function deepClone(obj) {
  return JSON.parse(JSON.stringify(obj));
}

// Debounce Function
function debounce(func, delay) {
  let timeout;

  return function (...args) {
    clearTimeout(timeout);

    timeout = setTimeout(() => {
      func(...args);
    }, delay);
  };
}

// Fetch Wrapper
async function fetchData(url) {
  try {
    const response = await fetch(url);

    if (!response.ok) {
      throw new Error("Failed to fetch data");
    }

    return await response.json();
  } catch (error) {
    console.log("Error:", error.message);
  }
}

// GroupBy Function
function groupBy(arr, key) {
  return arr.reduce((groups, item) => {
    const value = item[key];

    groups[value] = groups[value] || [];
    groups[value].push(item);

    return groups;
  }, {});
}