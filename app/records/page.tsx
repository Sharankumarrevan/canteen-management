"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

type RecordType = {
  _id: string;
  organization?: {
    organizationName?: string;
    subsidiaryName?: string;
    locationName?: string;
  };
  mealDetails?: {
    mealTitle?: string;
  };
};

export default function RecordsPage() {
  const [records, setRecords] = useState<RecordType[]>([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [searchField, setSearchField] = useState("organization");
  const router = useRouter();

  const rowsPerPage = 5;

  useEffect(() => {
    setCurrentPage(1);
  }, [searchTerm, searchField]);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const data = JSON.parse(localStorage.getItem("canteenRecords") || "[]");
    setRecords(Array.isArray(data) ? data : []);
  }, []);

  const deleteRecord = (id: string) => {
    const confirmDelete = window.confirm("Delete this record?");
    if (!confirmDelete) return;

    const updatedRecords = records.filter((record) => record._id !== id);
    localStorage.setItem("canteenRecords", JSON.stringify(updatedRecords));
    setRecords(updatedRecords);
  };

  const filteredRecords = records.filter((record) => {
    const value = searchTerm.toLowerCase();

    switch (searchField) {
      case "organization":
        return (record.organization?.organizationName || "")
          .toLowerCase()
          .includes(value);
      case "subsidiary":
        return (record.organization?.subsidiaryName || "")
          .toLowerCase()
          .includes(value);
      case "location":
        return (record.organization?.locationName || "")
          .toLowerCase()
          .includes(value);
      case "meal":
        return (record.mealDetails?.mealTitle || "")
          .toLowerCase()
          .includes(value);
      default:
        return true;
    }
  });

  const totalPages = Math.ceil(filteredRecords.length / rowsPerPage);
  const startIndex = (currentPage - 1) * rowsPerPage;
  const paginatedRecords = filteredRecords.slice(startIndex, startIndex + rowsPerPage);

  return (
    < div className="min-h-screen bg-slate-100">
      <div className="max-w-7xl mx-auto p-5">
        <div className="bg-white rounded-xl shadow border">
        <div className="p-6 border-b">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-2xl font-semibold">Canteen Records</h1>
              <p className="text-gray-500 mt-1">View, Edit and Delete Canteen Records</p>
            </div>
          </div>
        </div>

        <div className="p-5 border-b">
          <div className="flex items-center gap-3">
            <div className="flex h-10 items-center bg-gray-50 rounded-lg border flex-1 overflow-hidden">
              <div className="flex items-center bg-white border-r rounded-l-lg px-2 h-full w-44">
                <span className="text-gray-500 mr-2 text-sm"></span>
                <select
                  value={searchField}
                  onChange={(e) => setSearchField(e.target.value)}
                  className="w-full border-none outline-none bg-transparent text-sm font-medium text-slate-700"
                >
                  <option value="organization">Organization</option>
                  <option value="subsidiary">Subsidiary</option>
                  <option value="location">Location</option>
                  <option value="meal">Meal</option>
                </select>
              </div>

              <div className="flex-1 flex items-center bg-white rounded-r-lg px-2 h-full">
                <div className="relative flex-1">
                  <label htmlFor="searchInput" className="sr-only"></label>
                  <input
                    id="searchInput"
                    type="text"
                    placeholder="Search..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-3 pr-2 py-2 border-none outline-none bg-transparent text-sm"
                  />
                </div>
              </div>
            </div>

            <button
              onClick={() => router.push("/add-record")}
              className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg flex items-center gap-2 text-sm font-medium transition"
            >
              <span>+</span>
              <span>Add Record</span>
            </button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-max border border-gray-200">
            <thead>
              <tr className="bg-slate-50 border-b">
                <th className="py-3 pl-4 text-left text-[11px] font-semibold uppercase tracking-wide text-slate-600">Organization</th>
                <th className="py-3 pl-4 text-left text-[11px] font-semibold uppercase tracking-wide text-slate-600">Subsidiary</th>
                <th className="py-3 pl-4 text-left text-[11px] font-semibold uppercase tracking-wide text-slate-600">Location</th>
                <th className="py-3 pl-4 text-left text-[11px] font-semibold uppercase tracking-wide text-slate-600">Meal</th>
                <th className="py-3 pl-6 text-left text-[11px] font-semibold uppercase tracking-wide text-slate-600">Actions</th>
              </tr>
            </thead>
            <tbody className="text-[11px] font-semibold uppercase tracking-wide text-slate-600">
              {paginatedRecords.map((record) => (
                <tr key={record._id} className="border-b hover:bg-slate-50 transition-colors">
                  <td className="py-3 px-4">{record.organization?.organizationName}</td>
                  <td className="py-3 px-4">{record.organization?.subsidiaryName}</td>
                  <td className="py-3 px-4">{record.organization?.locationName}</td>
                  <td className="py-3 px-4">{record.mealDetails?.mealTitle}</td>
                  <td className="py-3 px-4">
                    <div className="flex gap-2 items-center">
                      <button
                        onClick={() => router.push(`/add-record?id=${record._id}&mode=view`)}
                        className="hover:scale-110 transition"
                      >
                        👁
                      </button>
                      <button
                        onClick={() => router.push(`/add-record?id=${record._id}`)}
                        className="hover:scale-110 transition"
                      >
                        ✏️
                      </button>
                      <button onClick={() => deleteRecord(record._id)} className="hover:scale-110 transition">
                        🗑
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              {paginatedRecords.length === 0 && (
                <tr>
                  <td colSpan={5} className="py-6 text-center text-sm text-gray-500">
                    No records found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="flex items-center justify-between px-4 py-3 border-t border-gray-200 bg-gray-50">
          <div className="text-xs text-gray-600">
            Showing {filteredRecords.length === 0 ? 0 : startIndex + 1} to {Math.min(startIndex + rowsPerPage, filteredRecords.length)} of {filteredRecords.length} entries
          </div>

          <div className="flex items-center gap-1.5">
            <button
              disabled={currentPage === 1}
              onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
              className="h-8 w-8 rounded border bg-white hover:bg-gray-100 text-sm disabled:opacity-50"
            >
              ‹
            </button>
            {Array.from({ length: totalPages }, (_, index) => (
              <button
                key={index}
                onClick={() => setCurrentPage(index + 1)}
                className={`h-8 w-8 rounded border text-sm ${
                  currentPage === index + 1 ? "bg-black text-white" : "bg-white hover:bg-gray-100"
                }`}
              >
                {index + 1}
              </button>
            ))}
            <button
              disabled={currentPage === totalPages || totalPages === 0}
              onClick={() => setCurrentPage((prev) => Math.min(prev + 1, totalPages))}
              className="h-8 w-8 rounded border bg-white hover:bg-gray-100 text-sm disabled:opacity-50"
            >
              ›
            </button>
          </div>
        </div>
      </div>
    </div>
    </div>
  );
}

