import fs from "fs";

const path = "C:\\Users\\Lenovo\\Downloads\\manipal\\intro-computer-arch";
function renameFile(files: string[]) {
  const allPdfFiles = files.filter((file: string) => file.includes(".pdf"));

  const pdfFileObj: { [key: string]: string } = {};
  allPdfFiles.forEach((pdfFile: string) => {
    const [chapterName, unitNumber] = pdfFile.split(".")[0]!.split("_");

    const newFileName = `${unitNumber}_${chapterName}.pdf`;
    // pdfFileObj[pdfFile] = newFileName;

    fs.rename(`${path}\\${pdfFile}`, `${path}\\${newFileName}`, console.log);
  });
}
async function combinePdf(files: string[]) {
  let pdfMergeLib;
  try {
    pdfMergeLib = await import("pdf-merger-js");
    if (pdfMergeLib) {
      pdfMergeLib = pdfMergeLib.default;
      const pdfMerger = new pdfMergeLib();
      console.log(JSON.stringify(files));
      sortPdfFileBuyUnit(files);
      for (const file of files) {
        await pdfMerger.add(`${path}\\${file}`)
      }
      pdfMerger.save("computer-architure-merged.pdf");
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
  console.log(files);
}
function getUnitIndex(fileName: string): number {
  const unitIndex: string = fileName.split("_")[0]!.split("-")[1]!;
  return +unitIndex;
}
fs.readdir(path, async (err, files: string[]) => {
  const allPdfFiles = files.filter((file: string) => file.includes(".pdf"));
  combinePdf(allPdfFiles);
  // console.log({pdfFileObj})
  //   if(!err) renameFile(files)
});
