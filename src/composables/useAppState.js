import { ref, reactive } from "vue";

// Global state
const isDataLoaded = ref(false);
const db = ref(null);
const SQL = ref(null);
const sheetData = ref([]);
const headers = ref([]);
const tableName = ref("data");

export function useAppState() {
  return {
    isDataLoaded,
    db,
    SQL,
    sheetData,
    headers,
    tableName,

    setDataLoaded(value) {
      isDataLoaded.value = value;
    },

    setDatabase(database) {
      db.value = database;
    },

    setSQL(sql) {
      SQL.value = sql;
    },

    setSheetData(data) {
      sheetData.value = data;
    },

    setHeaders(h) {
      headers.value = h;
    },

    reset() {
      isDataLoaded.value = false;
      db.value = null;
      sheetData.value = [];
      headers.value = [];
    },
  };
}
