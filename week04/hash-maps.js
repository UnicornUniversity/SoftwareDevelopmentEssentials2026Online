// key-value store

const cache = {};
cache["John"] = 21;
cache["Mary"] = 52;
cache[0] = 100;

console.log(cache["John"]);
console.log(cache[0]);

// https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Map
const map = new Map();
map.set("John", 21);

if (map.has("John")) console.log(map.get("John"));


