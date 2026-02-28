const XLSX = require('xlsx');
const path = 'c:\\Users\\Lenovo\\Desktop\\progects\\School\\KHATAR\\edupro-manager\\resilta\\New folder\\2AS......xlsx';
try {
  const wb = XLSX.readFile(path, {cellFormula: true});
  console.log('loaded', path);
  console.log('Sheets:', wb.SheetNames);
  wb.SheetNames.forEach(name=>{
    const ws = wb.Sheets[name];
    console.log('Sheet', name);
    const range = XLSX.utils.decode_range(ws['!ref'] || 'A1');
    for(let R=range.s.r; R<=Math.min(range.e.r,20); ++R){
      let row=[];
      for(let C=range.s.c; C<=Math.min(range.e.c,9); ++C){
        const cell = ws[XLSX.utils.encode_cell({r:R,c:C})];
        if(cell){
          row.push(cell.f?`=${cell.f}`:cell.v);
        } else row.push('');
      }
      if(row.some(v=>v!=='')) console.log(row);
    }
  });
} catch (e) {
  console.error('error reading file', e);
}
