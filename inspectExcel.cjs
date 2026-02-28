const XLSX = require('xlsx');
const fs = require('fs');
const path = require('path');

const files = [
  'c:\\Users\\Lenovo\\Desktop\\progects\\School\\KHATAR\\edupro-manager\\resilta\\New folder\\2AS......xlsx',
  'c:\\Users\\Lenovo\\Desktop\\progects\\School\\KHATAR\\edupro-manager\\resilta\\New folder\\4 AF.xlsx'
];

const outputDir = path.join(__dirname, 'temp_inspect');
if (!fs.existsSync(outputDir)) {
  fs.mkdirSync(outputDir);
}

files.forEach((filePath, fileIdx) => {
  console.log(`\n--- Inspecting File ${fileIdx + 1}: ${filePath} ---`);
  try {
    const wb = XLSX.readFile(filePath, { cellFormula: true });
    wb.SheetNames.forEach(name => {
      console.log(`\nSheet: ${name}`);
      const ws = wb.Sheets[name];

      const range = XLSX.utils.decode_range(ws['!ref'] || 'A1');
      const rows = [];
      for (let R = range.s.r; R <= Math.min(range.e.r, 200); ++R) {
        let row = [];
        let hasData = false;
        for (let C = range.s.c; C <= Math.min(range.e.c, 50); ++C) {
          const cell = ws[XLSX.utils.encode_cell({ r: R, c: C })];
          if (cell) {
            row.push(cell.f ? { v: cell.v, f: `=${cell.f}` } : cell.v);
            hasData = true;
          } else row.push('');
        }
        if (hasData) rows.push({ r: R, data: row });
      }

      const safeName = name.replace(/[^a-z0-9]/gi, '_');
      const outputFilename = path.join(outputDir, `excel_inspect_${fileIdx}_${safeName}.json`);
      fs.writeFileSync(outputFilename, JSON.stringify(rows, null, 2));
      console.log(`Wrote ${rows.length} rows to ${outputFilename}`);
    });
  } catch (err) {
    console.error('Error reading file:', filePath, err.message);
  }
});
