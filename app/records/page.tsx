"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

type RecordType = {
  _id: string;
  organization?: {
    organizationCode?: string;
    subsidiaryCode?: string;
    locationCode?: string;

  };
  mealDetails?: {
    mealTitle?: string;
  };
   mealConfig?: {
    dayOfWeek?: string;
    mealTitle?: string;
    fromTime?: string;
    toTime?: string;
  };
};

export default function RecordsPage() {
   const [mealDetailsRecords, setMealDetailsRecords] = useState<RecordType[]>([]);
   const [mealDetailsSearch, setMealDetailsSearch] = useState("");
   const [searchField, setSearchField] = useState("organization");
   const [mealDetailsPage, setMealDetailsPage] = useState(1);
   const rowsPerPage = 5;
   const [mealConfigRecords, setMealConfigRecords] = useState<any[]>([]);
  const [mealConfigSearch, setMealConfigSearch] = useState("");
   const [mealConfigPage, setMealConfigPage] = useState(1);

const filteredMealConfig = mealConfigRecords.filter((record) =>
  (record.organization?.organizationCode || "")
    .toLowerCase()
    .includes(mealConfigSearch.toLowerCase())
);

const mealConfigRowsPerPage = 5;

  
   const router = useRouter();

   useEffect(() => {
  setMealDetailsRecords(
    JSON.parse(localStorage.getItem("mealDetailsRecords") || "[]")
  );

  setMealConfigRecords(
    JSON.parse(localStorage.getItem("mealConfigRecords") || "[]")
  );

}, []);
const filteredMealDetails = mealDetailsRecords.filter((record) =>
  (record.organization?.organizationCode || "")
    .toLowerCase()
    .includes(mealDetailsSearch.toLowerCase())
);
const mealDetailsPaginated = filteredMealDetails.slice(
  (mealDetailsPage - 1) * rowsPerPage,
  mealDetailsPage * rowsPerPage
);

const mealDetailsTotalPages = Math.ceil(
  filteredMealDetails.length / rowsPerPage
);

  const deleteMealDetails = (id: string) => {
    const confirmDelete = window.confirm("Delete this record?");

    if (!confirmDelete) return;

    const updatedRecords = mealDetailsRecords.filter(
      (record) => record._id !== id
    );

    localStorage.setItem(
      "mealDetailsRecords",
      JSON.stringify(updatedRecords)
    );

    setMealDetailsRecords(updatedRecords);
  };

//   meal config

const mealConfigPaginated = filteredMealConfig.slice(
  (mealConfigPage - 1) * mealConfigRowsPerPage,
  mealConfigPage * mealConfigRowsPerPage
);

const mealConfigTotalPages = Math.ceil(
  filteredMealConfig.length / mealConfigRowsPerPage
);

const deleteMealConfig = (id: string) => {
  const confirmDelete = window.confirm("Delete this record?");

  if (!confirmDelete) return;

  const updatedRecords = mealConfigRecords.filter(
    (record) => record._id !== id
  );

  localStorage.setItem(
    "mealConfigRecords",
    JSON.stringify(updatedRecords)
  );

  setMealConfigRecords(updatedRecords);
};




  return (

    < div className="min-h-screen bg-slate-100">
      <div className="max-w-7xl mx-auto p-5">
        <div className="bg-white rounded-xl shadow border overflow-hidden">

  {/* Header */}
  <div className="p-6 border-b">
    <div className="flex justify-between items-center">
      <div>
        <h1 className="text-2xl font-semibold">
          Meal Details Records
        </h1>

        <p className="text-gray-500 mt-1">
          View, Edit and Delete Meal Details Records
        </p>
      </div>
    </div>
  </div>

  {/* Search + Add Record */}
  <div className="p-5 border-b">
    <div className="flex items-center gap-3">

      <div className="flex h-10 items-center bg-gray-50 rounded-lg border flex-1 overflow-hidden">

        <div className="flex items-center bg-white border-r rounded-l-lg px-2 h-full w-44">
          <select
            value={searchField}
            onChange={(e) => setSearchField(e.target.value)}
            className="w-full border-none outline-none bg-transparent text-sm font-medium text-slate-700 cursor-pointer"
          >
            <option value="organization">Organization</option>
            <option value="subsidiary">Subsidiary</option>
            <option value="location">Location</option>
            <option value="meal">Meal</option>
          </select>
        </div>

        <div className="flex-1 flex items-center bg-white rounded-r-lg px-2 h-full">
          <input
            type="text"
            placeholder="Search..."
            value={mealDetailsSearch}
            onChange={(e) => {
              setMealDetailsSearch(e.target.value);
              setMealDetailsPage(1);
            }}
            className="w-full pl-3 pr-2 py-2 border-none outline-none bg-transparent text-sm"
          />
        </div>

      </div>

      <button
        onClick={() => router.push("/meal-details")}
        className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg flex items-center gap-2 text-sm font-medium transition cursor-pointer"
      >
        <span>+</span>
        <span>Add Record</span>
      </button>

    </div>
  </div>

  {/* Table */}
  <div className="overflow-x-auto">
  <table className="w-full min-w-max border-collapse">

    <thead>
      <tr className="bg-slate-50 border-b">
        <th className="py-3 pl-4 text-left">Organization</th>
        <th className="py-3 pl-4 text-left">Subsidiary</th>
        <th className="py-3 pl-4 text-left">Location</th>
        <th className="py-3 pl-4 text-left">Meal</th>
        <th className="py-3 pl-4 text-left">Actions</th>
      </tr>
    </thead>

    <tbody>
      {mealDetailsPaginated.map((record) => (
        <tr key={record._id} className="border-b">

          <td className="py-3 px-4">
            {record.organization?.organizationCode}
          </td>

          <td className="py-3 px-4">
            {record.organization?.subsidiaryCode}
          </td>


          <td className="py-3 px-4">
            {record.organization?.locationCode}
          </td>

          <td className="py-3 px-4">
            {record.mealDetails?.mealTitle}
          </td>

          <td className="py-3 px-4">
            <div className="flex gap-2">

              <button
                onClick={() =>
                  router.push(
                    `/meal-details?id=${record._id}&mode=view`
                  )
                }
              >
                👁
              </button>

              <button
                onClick={() =>
                  router.push(
                    `/meal-details?id=${record._id}`
                  )
                }
              >
                ✏️
              </button>

              <button
                onClick={() =>
                  deleteMealDetails(record._id)
                }
              >
                🗑
              </button>

            </div>
          </td>

        </tr>
      ))}

      {mealDetailsPaginated.length === 0 && (
        <tr>
          <td colSpan={5} className="text-center py-6">
            No records found.
          </td>
        </tr>
      )}
    </tbody>

  </table>
</div>

  {/* Pagination */}
  <div className="flex items-center justify-between px-4 py-3 border-t border-gray-200 bg-gray-50 rounded-b-xl">

    <div className="text-xs text-gray-600">
      Showing {mealDetailsPaginated.length} of {filteredMealDetails.length} entries
    </div>

    <div className="flex items-center gap-1.5">

      <button
        disabled={mealDetailsPage === 1}
        onClick={() => setMealDetailsPage(prev => prev - 1)}
        className="h-8 w-8 rounded border bg-white"
      >
        ‹
      </button>

      {Array.from(
        { length: mealDetailsTotalPages },
        (_, index) => (
          <button
            key={index}
            onClick={() => setMealDetailsPage(index + 1)}
            className={`h-8 w-8 rounded border ${
              mealDetailsPage === index + 1
                ? "bg-black text-white"
                : "bg-white"
            }`}
          >
            {index + 1}
          </button>
        )
      )}

      <button
        disabled={mealDetailsPage === mealDetailsTotalPages}
        onClick={() => setMealDetailsPage(prev => prev + 1)}
        className="h-8 w-8 rounded border bg-white"
      >
        ›
      </button>

    </div>

  </div>

        </div>

      <div className="mt-6">
       <div className=" bg-white rounded-xl shadow border overflow-hidden">
        <div className="p-4 border-b">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-2xl font-semibold">  Meal Configuration Records</h1>
              <p className="text-gray-500 mt-1">View, Edit and Delete  Meal Configuration Records</p>
            </div>
          </div>
        </div>

        <div className="p-5 border-b">
  <div className="flex items-center gap-3">

    <div className="flex h-10 items-center bg-gray-50 rounded-lg border flex-1 overflow-hidden">

      <div className="flex items-center bg-white border-r rounded-l-lg px-2 h-full w-44">
        <select
          className="w-full border-none outline-none bg-transparent text-sm font-medium text-slate-700"
        >
          <option>Organization</option>
        </select>
      </div>

      <div className="flex-1 flex items-center bg-white rounded-r-lg px-2 h-full">
        <input
          type="text"
          placeholder="Search..."
          value={mealConfigSearch}
          onChange={(e) => {
            setMealConfigSearch(e.target.value);
            setMealConfigPage(1);
          }}
          className="w-full pl-3 pr-2 py-2 border-none outline-none bg-transparent text-sm"
        />
      </div>

    </div>

    <button
      onClick={() => router.push("/meal-config")}
      className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg flex items-center gap-2 text-sm font-medium"
    >
      <span>+</span>
      <span>Add Record</span>
    </button>

  </div>
</div>

       

        <div className="overflow-x-auto">
  <table className="w-full min-w-max border-collapse">

    <thead>
      <tr className="bg-slate-50 border-b">
        <th className="py-3 pl-4 text-left">Organization</th>
        <th className="py-3 pl-4 text-left">Subsidiary</th>
        <th className="py-3 pl-4 text-left">Location</th>
        <th className="py-3 pl-4 text-left">from</th>
        <th className="py-3 pl-4 text-left">to</th>
        <th className="py-3 pl-4 text-left">Meal</th>
        <th className="py-3 pl-4 text-left">Actions</th>
      </tr>
    </thead>

    <tbody>
  {mealConfigPaginated.map((record) => (
    <tr key={record._id} className="border-b">

      <td className="py-3 px-4">
        {record.organization?.organizationCode}
      </td>

      <td className="py-3 px-4">
        {record.organization?.subsidiaryCode}
      </td>

      <td className="py-3 px-4">
        {record.organization?.locationCode}
      </td>


      <td className="py-3 px-4">
        {record.mealConfig?.fromTime}
      </td>

      <td className="py-3 px-4">
        {record.mealConfig?.toTime}
      </td>

      
      <td className="py-3 px-4">
        {record.mealConfig?.mealTitle}
      </td>

      <td className="py-3 px-4">
        <div className="flex gap-2">

          <button
            onClick={() =>
              router.push(
                `/meal-config?id=${record._id}&mode=view`
              )
            }
          >
            👁
          </button>

          <button
            onClick={() =>
              router.push(
                `/meal-config?id=${record._id}`
              )
            }
          >
            ✏️
          </button>

          <button
            onClick={() =>
              deleteMealConfig(record._id)
            }
          >
            🗑
          </button>

        </div>
      </td>

    </tr>
  ))}

  {mealConfigPaginated.length === 0 && (
    <tr>
      <td colSpan={6} className="text-center py-6">
        No records found.
      </td>
    </tr>
  )}
</tbody>

  </table>

  <div className="flex items-center justify-between px-4 py-3 border-t border-gray-200 bg-gray-50 rounded-b-xl">

  <div className="text-xs text-gray-600">
    Showing {mealConfigPaginated.length} of {filteredMealConfig.length} entries
  </div>

  <div className="flex items-center gap-1.5">

    <button
      disabled={mealConfigPage === 1}
      onClick={() => setMealConfigPage(prev => prev - 1)}
      className="h-8 w-8 rounded border bg-white"
    >
      ‹
    </button>

    {Array.from(
      { length: mealConfigTotalPages },
      (_, index) => (
        <button
          key={index}
          onClick={() => setMealConfigPage(index + 1)}
          className={`h-8 w-8 rounded border ${
            mealConfigPage === index + 1
              ? "bg-black text-white"
              : "bg-white"
          }`}
        >
          {index + 1}
        </button>
      )
    )}

    <button
      disabled={mealConfigPage === mealConfigTotalPages}
      onClick={() => setMealConfigPage(prev => prev + 1)}
      className="h-8 w-8 rounded border bg-white"
    >
      ›
    </button>

  </div>

</div>
</div>
      </div>
      </div>

     </div>

    </div>
 
  
  );
}

