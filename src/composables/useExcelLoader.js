import * as XLSX from "xlsx";
import { message } from "ant-design-vue";
import { useAppState } from "./useAppState";
import { useRouter } from "vue-router";

export function useExcelLoader() {
  const {
    db,
    SQL,
    setDatabase,
    setSQL,
    setSheetData,
    setHeaders,
    setDataLoaded,
  } = useAppState();
  const router = useRouter();

  async function initializeSQL() {
    if (!SQL.value) {
      const initSqlJs = (await import("sql.js")).default;
      const sql = await initSqlJs({
        locateFile: (file) => `https://sql.js.org/dist/${file}`,
      });
      setSQL(sql);
      return sql;
    }
    return SQL.value;
  }

  async function loadExcelFile(file) {
    try {
      // Validate file type
      if (!file.name.match(/\.(xlsx|xls)$/i)) {
        message.error("Please upload a valid Excel file (.xlsx or .xls)");
        return { success: false, error: "Invalid file type" };
      }

      message.loading({ content: "Loading Excel file...", key: "loading" });

      // Read Excel file
      const arrayBuffer = await file.arrayBuffer();
      const workbook = XLSX.read(arrayBuffer, { type: "array" });

      if (!workbook.SheetNames || workbook.SheetNames.length === 0) {
        message.error({ content: "Excel file has no sheets", key: "loading" });
        return { success: false, error: "No sheets found" };
      }

      // Process first sheet (can be extended to handle multiple sheets)
      const sheetName = workbook.SheetNames[0];
      const sheet = workbook.Sheets[sheetName];
      const json = XLSX.utils.sheet_to_json(sheet, { defval: "" });

      if (!json || json.length === 0) {
        message.error({ content: "Excel sheet is empty", key: "loading" });
        return { success: false, error: "Empty sheet" };
      }

      // Validate data structure
      const validationResult = validateExcelData(json);
      if (!validationResult.valid) {
        message.error({
          content: `Validation failed: ${validationResult.error}`,
          key: "loading",
        });
        return { success: false, error: validationResult.error };
      }

      message.loading({ content: "Converting to SQLite...", key: "loading" });

      // Initialize SQL.js if needed
      const sql = await initializeSQL();

      // Create SQLite database
      const database = new sql.Database();
      const result = await createSQLiteTable(database, json);

      if (!result.success) {
        message.error({ content: result.error, key: "loading" });
        return result;
      }

      // Update state
      setSheetData(json);
      setHeaders(Object.keys(json[0]));
      setDatabase(database);
      setDataLoaded(true);

      message.success({
        content: `Successfully loaded ${json.length} rows from Excel`,
        key: "loading",
        duration: 3,
      });

      // Navigate to home
      router.push("/home");

      return { success: true, rowCount: json.length };
    } catch (error) {
      console.error("Error loading Excel:", error);
      message.error({
        content: `Error loading file: ${error.message}`,
        key: "loading",
      });
      return { success: false, error: error.message };
    }
  }

  function validateExcelData(data) {
    if (!Array.isArray(data) || data.length === 0) {
      return { valid: false, error: "Data must be a non-empty array" };
    }

    // Check that all rows have the same keys
    const firstRowKeys = Object.keys(data[0]);
    if (firstRowKeys.length === 0) {
      return { valid: false, error: "First row has no columns" };
    }

    for (let i = 1; i < Math.min(data.length, 100); i++) {
      const rowKeys = Object.keys(data[i]);
      if (rowKeys.length !== firstRowKeys.length) {
        return {
          valid: false,
          error: `Row ${i + 1} has inconsistent column count`,
        };
      }
    }

    return { valid: true };
  }

  async function createSQLiteTable(database, rows) {
    try {
      if (!rows || rows.length === 0) {
        return { success: false, error: "No data to insert" };
      }

      const cols = Object.keys(rows[0]);
      if (cols.length === 0) {
        return { success: false, error: "No columns found" };
      }

      // Drop existing table
      database.run(`DROP TABLE IF EXISTS data;`);

      // Create table with TEXT columns (can be optimized later with proper types)
      const createTableSQL = `CREATE TABLE data (${cols
        .map((c) => `"${c}" TEXT`)
        .join(", ")})`;
      database.run(createTableSQL);

      // Prepare insert statement
      const stmt = database.prepare(
        `INSERT INTO data VALUES (${cols.map(() => "?").join(",")})`
      );

      // Insert rows
      for (const row of rows) {
        stmt.run(cols.map((c) => String(row[c] || "")));
      }

      stmt.free();

      return { success: true, rowCount: rows.length };
    } catch (error) {
      console.error("Error creating SQLite table:", error);
      return { success: false, error: error.message };
    }
  }

  return {
    loadExcelFile,
    initializeSQL,
  };
}
