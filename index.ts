import fs from "fs";
const allFiles = "/Users/sakshambakshi/Downloads/manipal/content/3rd-sem/os";
const path = "/Users/sakshambakshi/Downloads/manipal/content/";
function renameFile(files: string[]) {
  const allPdfFiles = files.filter((file: string) => file.includes(".pdf"));

  const pdfFileObj: { [key: string]: string } = {};
  allPdfFiles.forEach((pdfFile: string) => {
    const fileNameWithoutExtension = pdfFile.split(".")[0];
    if(!fileNameWithoutExtension) return ;
    const [chapterName, unitNumber] = fileNameWithoutExtension!.split("_");
    if(!unitNumber?.includes("Unit")) {
      console.log("already renamed");
      return;
    }
    const newFileName = `${unitNumber}_${chapterName}.pdf`;
    // pdfFileObj[pdfFile] = newFileName;
    const [oldFilePath , newFilePath] = [`${allFiles}/${pdfFile}` , `${allFiles}/${newFileName}`];
    
    fs.rename(oldFilePath, newFilePath, console.log);
  });
}
async function combinePdf(files: string[]) {
  let pdfMergeLib;
  try {
    pdfMergeLib = await import("pdf-merger-js");
    if (pdfMergeLib) {
      pdfMergeLib = pdfMergeLib.default;
      const pdfMerger = new pdfMergeLib();
      // console.log(JSON.stringify(files));
      sortPdfFileBuyUnit(files);
 
      console.log({sortedFiles: files})
      for (const file of files) {
        await pdfMerger.add(`${allFiles}/${file}`)
      }
      
      pdfMerger.save(`${allFiles}/combined.pdf`);
      // const pdfMerge = new pdfMergeLib();
    }
  } catch (Err) {
    console.log("error in importing");
  }
}

function sortPdfFileBuyUnit(files: string[]) {
  files = files.sort((aFileName: string, bFileName: string) => {
    const [aUnit, bUnit]: number[] = [aFileName, bFileName].map(getUnitIndex)!;
    if (aUnit && bUnit) return aUnit - bUnit;
    return 0;
  });
  return files
  console.log(files);
}
const fileObj = {};
function getUnitIndex(fileName: string): number {
  let unitIndex: RegExpMatchArray = fileName!.match(/\d+\.?\d*/g)!;
  if(unitIndex.length > 1) unitIndex = [unitIndex[0]];
    //@ts-expect-error
  fileObj[fileName] = unitIndex;
  return +unitIndex;
}
fs.readdir(allFiles, async (err, files: string[]) => {
  if(!err){
    const allPdfFiles = files.filter((file: string) => file.includes(".pdf") && file.includes("Unit"));

    renameFile(allPdfFiles)
  
    combinePdf(allPdfFiles);

  }
  // combinePdf(allPdfFiles);
  // console.log({pdfFileObj})
  //   if(!err) renameFile(files)
});

// console.log(" Unit – 5_Inheritance in Java.pdf".match(/\d+\.?\d*/g))