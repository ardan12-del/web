const fs = require("fs");

function token(){
  return Math.random().toString(36).substring(2,9);
}

const set = new Set();

while(set.size < 400){
  set.add(token());
}

let csv = "token,status\n";

for(const t of set){
  csv += `${t},unused\n`;
}

fs.writeFileSync("tokens.csv",csv);

console.log("400 token generated");