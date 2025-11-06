import path from 'path';

const datas = "https://github.com/Nishanth0912/Farm_Project/blob/main/Farm_Sync/index.html";
console.log("Direct Name",path.dirname(datas));
console.log("Path Name",path.basename(datas));
console.log("Extension",path.extname(datas));

console.log(path.join("html","datas","react"));
console.log(path.resolve());