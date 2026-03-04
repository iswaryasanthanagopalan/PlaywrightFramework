const XLSX = require('xlsx');
const path = require('path');
const fs = require('fs');

/**
 * Reads Excel file and returns data as an array of objects
 * @param {string} relativePath - relative path from project root
 * @param {string} sheetName - sheet to read
 * @returns {Array<Object>} data
 */
function getExcelData(relativePath, sheetName) {
  const filePath = path.isAbsolute(relativePath)
    ? relativePath
    : path.resolve(__dirname, '..', relativePath);

  console.log('📂 Reading Excel from:', filePath, '(cwd=', process.cwd(), ')');

  // Check if file exists
  if (!fs.existsSync(filePath)) {
    throw new Error(`❌ Excel file not found at: ${filePath}`);
  }

  // Read workbook
  const workbook = XLSX.readFile(filePath);

  // Get sheet
  const sheet = workbook.Sheets[sheetName];
  if (!sheet) {
    throw new Error(`❌ Sheet "${sheetName}" not found in ${filePath}`);
  }

  // Convert to JSON
  const data = XLSX.utils.sheet_to_json(sheet, { defval: "" });

  return data;
}

module.exports = { getExcelData };

