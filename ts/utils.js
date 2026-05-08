"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
// Deep Clone
function deepClone(obj) {
    return JSON.parse(JSON.stringify(obj));
}
// Debounce
function debounce(func, delay) {
    let timeout;
    return (...args) => {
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
            throw new Error("Failed to fetch");
        }
        return await response.json();
    }
    catch (error) {
        console.log(error.message);
    }
}
// GroupBy
function groupBy(arr, key) {
    return arr.reduce((groups, item) => {
        const value = String(item[key]);
        groups[value] = groups[value] || [];
        groups[value].push(item);
        return groups;
    }, {});
}
//# sourceMappingURL=utils.js.map