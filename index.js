const XLSX= require("xlsx");
const fs=require("fs");
// read the Excel workbook
const workbook = XLSX.readFile("./Sheets/Test2.xlsx"); //update the path manually when u are testing on different spreadsheets.
// get all sheet names from spreadsheet
const sheetNames = workbook.SheetNames;
//log sheet names
console.log(sheetNames);
//create an empty object
const result={};
sheetNames.forEach(sheetName=>{
    //get theme :text before -
    const theme=sheetName.split("-")[0].trim();
    // if theme not exist create an empty array to that theme
    if(!result[theme]){
        result[theme]=[];
    }
    // check if it is subtheme or not(includes "-")
    if (sheetName.includes("-")) {
        result[theme].push(sheetName);
    }
});
//check result
console.log(result);
//push the result into output file
// convert JS object to JSON string
const jsonData = JSON.stringify(result, null, 2);
// write to output.json
fs.writeFileSync("output.json", jsonData, "utf8");
console.log("output.json file created successfully");
