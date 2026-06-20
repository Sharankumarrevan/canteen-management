import Link from "next/link";

export default function Home() {
  return (
    < div className="min-h-screen bg-slate-100">
    <div className="max-w-7xl mx-auto p-5">

      <div className="bg-white rounded-xl shadow border">

        {/* Header */}
        <div className="p-6 border-b">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-2xl font-semibold">
                Canteen Records
              </h1>

              <p className="text-gray-500 mt-1">
                View, Edit and Delete Canteen Records
              </p>
            </div>
          </div>
        </div>

        {/* Search */}
        <div className="p-5 border-b">
          <div className="flex items-center gap-4">

            <div className="flex bg-gray-50 rounded-lg border flex-1">

              {/* Filter Dropdown */}
              <div className="flex items-center bg-white border-r rounded-l-lg px-3 py-2 w-56">

                <select
                  className="w-full border-none outline-none bg-transparent text-sm font-medium"
                >
                  <option value="organization">
                    Organization
                  </option>

                  <option value="subsidiary">
                    Subsidiary
                  </option>

                  <option value="location">
                    Location
                  </option>

                  <option value="meal">
                    Meal
                  </option>
                </select>

              </div>

              {/* Search Input */}
              <div className="flex-1 flex items-center bg-white rounded-r-lg">

                <input
                  type="text"
                  placeholder="Search..."
                  className="w-full px-3 py-2 border-none outline-none bg-transparent"
                />

              </div>

            </div>

            <Link
              href="/add-record"
              className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-3 rounded-lg flex items-center gap-2"
            >
              <span>+</span>
              <span>Add Record</span>
            </Link>

          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">

          <table className="w-full min-w-max border border-gray-200">

            <thead>

              <tr className="bg-slate-50 border-b">

                <th className="py-3 pl-4 text-left text-[11px] font-semibold uppercase tracking-wide text-slate-600">
                  Organization
                </th>

                <th className="py-3 pl-4 text-left text-[11px] font-semibold uppercase tracking-wide text-slate-600">
                  Subsidiary
                </th>

                <th className="py-3 pl-4 text-left text-[11px] font-semibold uppercase tracking-wide text-slate-600">
                  Location
                </th>

                <th className="py-3 pl-4 text-left text-[11px] font-semibold uppercase tracking-wide text-slate-600">
                  Meal
                </th>

                <th className="py-3 pl-6 text-left text-[11px] font-semibold uppercase tracking-wide text-slate-600">
                  Actions
                </th>

              </tr>

            </thead>

            <tbody>

              <tr>
                <td
                  colSpan={5}
                  className="text-center py-6 text-gray-500"
                >
                  No records found
                </td>
              </tr>

            </tbody>

          </table>

        </div>

        {/* Pagination */}

        <div className="flex items-center justify-between px-4 py-3 border-t border-gray-200 bg-gray-50">

          <div className="text-xs text-gray-600">
            Showing 1 to 5 of 0 entries
          </div>

          <div className="flex items-center gap-1.5">

            <button className="h-8 w-8 rounded border bg-white hover:bg-gray-100 text-sm">
              ‹
            </button>

            <button className="h-8 w-8 rounded border bg-black text-white text-sm">
              1
            </button>

            <button className="h-8 w-8 rounded border bg-white hover:bg-gray-100 text-sm">
              ›
            </button>

          </div>

        </div>

      </div>

    </div>
    </div>
  );
}