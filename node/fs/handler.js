// const file = require('fs')

// console.log(file);

// 1. Write File

// const data = file.writeFile("first.js",'console.log("first file from fs")',(err,data)=>{
//     if (err) {
//        throw console.log(err.message); 
//     }
//     console.log("File Created");
// })

// 2. Reading file

// const reading = file.readFile("first.js",'utf-8',(err,data)=>{
//     if(err) throw console.log(err.message);
//     console.log(`data is , ${data}`);
// })

// 3 append File

// file.appendFile("first.js","this is another line",(err,data)=>{
//     if (err) throw console.log(err.message);
//     console.log("successfully added");
// })

// 4. Delete File

// file.writeFile("demo.js","console.log('This is another file')",(err,data)=>{
//     if(err) throw err;
//     console.log("file created");
// })

// file.unlink("first.js",(err,data)=>{
//     if(err) throw err;
//     console.log("file deleted");
// })

// 5.Rename File

// file.rename("demo.js","filehandling.js",(err,data)=>{
//     if(err) throw err;
//     console.log("File Renamed");
// })


// 6.Existing File

// if (file.existsSync('filehandling.js')) {
//     console.log('file exists');
// }else{
//     console.log('file not found');
// }


// 7. Make Directory

// file.mkdir("file_modules",(err,data)=>{
//     if(err) throw err;
//     console.log("Folder Created");
// })

// 8. Files in directory
// file.readdir("./",(err,data)=>{
//     if(err) throw err
//     console.log(`files in`,data);
// })


// const fs = require('fs');

// fs.writeFile("newfile.txt","i'm from new file",(err,data)=>{
//     if(err) throw console.log(err);;
//     console.log("file created");

//     fs.readFile("newfile.txt","utf-8",(err,data)=>{
//         if(err) throw console.log(err);
//         console.log("data is",data);
//     })
// })