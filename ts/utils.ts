// Deep Clone
function deepClone<T>(obj: T): T {
  return JSON.parse(JSON.stringify(obj));
}

// Debounce
function debounce(
  func: (...args: any[]) => void,
  delay: number
) {
  let timeout: ReturnType<typeof setTimeout>;

  return (...args: any[]) => {
    clearTimeout(timeout);

    timeout = setTimeout(() => {
      func(...args);
    }, delay);
  };
}

// Fetch Wrapper
async function fetchData(url: string): Promise<any> {
  try {
    const response = await fetch(url);

    if (!response.ok) {
      throw new Error("Failed to fetch");
    }

    return await response.json();
  } catch (error: any) {
    console.log(error.message);
  }
}

// GroupBy
function groupBy<T>(
  arr: T[],
  key: keyof T
): Record<string, T[]> {
  return arr.reduce((groups, item) => {
    const value = String(item[key]);

    groups[value] = groups[value] || [];
    groups[value].push(item);

    return groups;
  }, {} as Record<string, T[]>);
}