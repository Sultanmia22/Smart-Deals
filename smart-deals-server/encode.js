// encode.js
const fs = require("fs");
const key = fs.readFileSync("./simple-firebase-auth-2-8329a-firebase-adminsdk-fbsvc-eb790a6afb.json", "utf8");
const base64 = Buffer.from(key).toString("base64");
console.log(base64);