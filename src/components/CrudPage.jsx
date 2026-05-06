import { useEffect, useMemo, useState } from "react";
import { createRecord, deleteRecord, getCollection, updateRecord } from "../data/store";

function emptyRecord(fields) {
  return fields.reduce((record, field) => ({ ...record, [field.name]: field.defaultValue || "" }), {});
}

function normalizeRecord(fields, formData) {
  return fields.reduce((record, field) => {
    const value = formData[field.name];
    record[field.name] = field.type === "number" ? Number(value || 0) : value;
    return record;
  }, {});
}

function CrudPage({ title, collectionName, fields }) {
  const [records, setRecords] = useState([]);
  const [formData, setFormData] = useState(() => emptyRecord(fields));
  const [editingId, setEditingId] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    setRecords(getCollection(collectionName));
  }, [collectionName]);

  const filteredRecords = useMemo(() => {
    const query = searchTerm.trim().toLowerCase();

    if (!query) {
      return records;
    }

    return records.filter((record) =>
      Object.values(record).some((value) => String(value).toLowerCase().includes(query))
    );
  }, [records, searchTerm]);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((current) => ({ ...current, [name]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    const record = normalizeRecord(fields, formData);
    const nextRecords = editingId
      ? updateRecord(collectionName, editingId, record)
      : createRecord(collectionName, record);

    setRecords(nextRecords);
    setEditingId(null);
    setFormData(emptyRecord(fields));
  };

  const handleEdit = (record) => {
    setEditingId(record.id);
    setFormData(
      fields.reduce((nextFormData, field) => ({ ...nextFormData, [field.name]: record[field.name] ?? "" }), {})
    );
  };

  const handleDelete = (id) => {
    const nextRecords = deleteRecord(collectionName, id);
    setRecords(nextRecords);

    if (Number(editingId) === Number(id)) {
      setEditingId(null);
      setFormData(emptyRecord(fields));
    }
  };

  const handleCancel = () => {
    setEditingId(null);
    setFormData(emptyRecord(fields));
  };

  return (
    <section className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">{title}</h1>
          <p className="text-sm text-slate-500">Create, view, edit, and delete demo records.</p>
        </div>

        <input
          className="w-full rounded border border-slate-300 bg-white px-3 py-2 text-sm outline-none focus:border-blue-500 sm:w-72"
          placeholder={`Search ${title.toLowerCase()}`}
          value={searchTerm}
          onChange={(event) => setSearchTerm(event.target.value)}
        />
      </div>

      <form onSubmit={handleSubmit} className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {fields.map((field) => (
            <label key={field.name} className="text-sm font-medium text-slate-700">
              {field.label}
              {field.options ? (
                <select
                  className="mt-1 w-full rounded border border-slate-300 px-3 py-2 outline-none focus:border-blue-500"
                  name={field.name}
                  value={formData[field.name]}
                  onChange={handleChange}
                  required={field.required}
                >
                  <option value="">Select {field.label}</option>
                  {field.options.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              ) : (
                <input
                  className="mt-1 w-full rounded border border-slate-300 px-3 py-2 outline-none focus:border-blue-500"
                  name={field.name}
                  type={field.type || "text"}
                  min={field.type === "number" ? "0" : undefined}
                  value={formData[field.name]}
                  onChange={handleChange}
                  required={field.required}
                />
              )}
            </label>
          ))}
        </div>

        <div className="mt-4 flex gap-2">
          <button className="rounded bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700">
            {editingId ? "Update" : "Create"}
          </button>

          {editingId && (
            <button
              type="button"
              className="rounded border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50"
              onClick={handleCancel}
            >
              Cancel
            </button>
          )}
        </div>
      </form>

      <div className="overflow-hidden rounded-lg border border-slate-200 bg-white shadow-sm">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-slate-200 text-sm">
            <thead className="bg-slate-50">
              <tr>
                <th className="px-4 py-3 text-left font-semibold text-slate-600">ID</th>
                {fields.map((field) => (
                  <th key={field.name} className="px-4 py-3 text-left font-semibold text-slate-600">
                    {field.label}
                  </th>
                ))}
                <th className="px-4 py-3 text-right font-semibold text-slate-600">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredRecords.map((record) => (
                <tr key={record.id}>
                  <td className="px-4 py-3 text-slate-600">{record.id}</td>
                  {fields.map((field) => (
                    <td key={field.name} className="px-4 py-3 text-slate-800">
                      {field.type === "number" && field.currency
                        ? `৳${Number(record[field.name]).toLocaleString()}`
                        : record[field.name]}
                    </td>
                  ))}
                  <td className="space-x-2 px-4 py-3 text-right">
                    <button
                      className="rounded border border-blue-200 px-3 py-1 font-medium text-blue-700 hover:bg-blue-50"
                      onClick={() => handleEdit(record)}
                    >
                      Edit
                    </button>
                    <button
                      className="rounded border border-red-200 px-3 py-1 font-medium text-red-700 hover:bg-red-50"
                      onClick={() => handleDelete(record.id)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}

              {!filteredRecords.length && (
                <tr>
                  <td className="px-4 py-8 text-center text-slate-500" colSpan={fields.length + 2}>
                    No records found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}

export default CrudPage;
