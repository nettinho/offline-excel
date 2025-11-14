import * as XLSX from "xlsx";
import { message } from "ant-design-vue";
import { useAppState } from "./useAppState";

export function useExcelExporter() {
  const { sheetData, headers } = useAppState();

  function exportToExcel(filename = "export.xlsx") {
    try {
      if (!sheetData.value || sheetData.value.length === 0) {
        message.warning("No data to export");
        return false;
      }

      // Create worksheet from data
      const ws = XLSX.utils.json_to_sheet(sheetData.value);

      // Create workbook and add worksheet
      const wb = XLSX.utils.book_new();
      XLSX.utils.book_append_sheet(wb, ws, "Data");

      // Write file
      XLSX.writeFile(wb, filename);

      message.success(`Excel file exported as ${filename}`);
      return true;
    } catch (error) {
      console.error("Error exporting Excel:", error);
      message.error(`Error exporting file: ${error.message}`);
      return false;
    }
  }

  return {
    exportToExcel,
  };
}
