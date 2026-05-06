import demoData from "./demoData.json";

const STORAGE_KEY = "ecom-admin-demo-data";

const clone = (value) => JSON.parse(JSON.stringify(value));

export function getDemoData() {
  const savedData = localStorage.getItem(STORAGE_KEY);

  if (!savedData) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(demoData));
    return clone(demoData);
  }

  try {
    return JSON.parse(savedData);
  } catch {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(demoData));
    return clone(demoData);
  }
}

export function saveDemoData(nextData) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(nextData));
}

export function resetDemoData() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(demoData));
  return clone(demoData);
}

export function getCollection(collectionName) {
  return getDemoData()[collectionName] || [];
}

export function saveCollection(collectionName, records) {
  const data = getDemoData();
  const nextData = {
    ...data,
    [collectionName]: records
  };

  saveDemoData(nextData);
  return records;
}

export function createRecord(collectionName, record) {
  const records = getCollection(collectionName);
  const nextId = records.length ? Math.max(...records.map((item) => Number(item.id))) + 1 : 1;
  const nextRecords = [{ ...record, id: nextId }, ...records];

  return saveCollection(collectionName, nextRecords);
}

export function updateRecord(collectionName, id, record) {
  const nextRecords = getCollection(collectionName).map((item) =>
    Number(item.id) === Number(id) ? { ...record, id: Number(id) } : item
  );

  return saveCollection(collectionName, nextRecords);
}

export function deleteRecord(collectionName, id) {
  const nextRecords = getCollection(collectionName).filter((item) => Number(item.id) !== Number(id));

  return saveCollection(collectionName, nextRecords);
}
