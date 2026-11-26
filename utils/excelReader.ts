import * as XLSX from 'xlsx'
import path from 'path'

export type LogIndata = {
    username:string
    password:string
    run:string
    expected:string

}
export function readExcel(filePath:string,sheetName:string): LogIndata[]{
    const fullPath = path.resolve(filePath);
    const workBook = XLSX.readFile(fullPath);
    const sheet = workBook.Sheets[sheetName];
    const jsonData: LogIndata[] = XLSX.utils.sheet_to_json(sheet);
    return jsonData;
}