"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useSearchParams } from "next/navigation";

export default function AddRecord() {
  
    const searchParams = useSearchParams();  
    const editId = searchParams.get("id");
    const mode = searchParams.get("mode");
    const isViewMode = mode === "view";

    const [formData, setFormData] = useState({

  organization: {
    organizationCode: "INOPS",
    subsidiaryCode: "",
    locationCode: ""
  },

  mealConfig: {
    dayOfWeek: "",
    mealTitle: "",
    fromTime: "",
    toTime: "",
    rate: "",
    subsidyPercentage: "",
    mealsServed: ""
  },

    });

    const [errors, setErrors] = useState<{ [key: string]: string }>({});

    
const validateForm = () => {
  const nextErrors: { [key: string]: string } = {};

  if (!formData.organization.organizationCode.trim()) {
    nextErrors.organizationCode = "This is required field";
  }

  if (!formData.mealConfig.mealTitle.trim()) {
    nextErrors.mealTitle = "This is required field";
  }

  setErrors(nextErrors);
  return Object.keys(nextErrors).length === 0;
};

    useEffect(() => {

  if (!editId) return;

  const records =
    JSON.parse(
      localStorage.getItem("mealConfigRecords") || "[]"
    );

  const existingRecord =
    records.find(
      (record: any) =>
        record._id === editId
    );

  if (existingRecord) {
    setFormData(existingRecord);
  }

}, [editId]);

    const router = useRouter();
    const saveRecord = () => {

      if (!validateForm()) return;

  const records =
    JSON.parse(
      localStorage.getItem(
        "mealConfigRecords"
      ) || "[]"
    );

  if (editId) {

    const updatedRecords =
      records.map(
        (record: any) =>

          record._id === editId
            ? {
                ...formData,
                _id: editId
              }
            : record
      );

    localStorage.setItem(
      "mealConfigRecords",
      JSON.stringify(updatedRecords)
    );

  } else {

    const newRecord = {
      _id: Date.now().toString(),
      ...formData
    };

    records.push(newRecord);

    localStorage.setItem(
      "mealConfigRecords",
      JSON.stringify(records)
    );

  }

  router.push("/records");

};
  return (
    <div className="bg-white min-h-screen">

      {/* HEADER */}
      <header className="w-full bg-gradient-to-r from-blue-50 via-white to-blue-50">

        <div className="flex items-center justify-between px-3 md:px-6 py-3 bg-gradient-to-r from-blue-600 to-blue-700 border-b border-blue-800">

          {/* LEFT */}
          <div className="flex items-center gap-4">

            <div className="flex items-center">

              <div className="w-[76px] h-[40px] bg-white rounded-lg flex items-center justify-center font-bold text-blue-600">
                LOGO
              </div>

            </div>

            <div className="h-6 w-px bg-blue-400/30"></div>

            <div className="flex items-center gap-2">

              <div className="w-8 h-8 rounded-lg bg-white/10 backdrop-blur-sm flex items-center justify-center border border-white/20">

                <span className="text-white text-lg font-bold">
                  C
                </span>

              </div>

              <div className="flex flex-col">

                <span className="text-white font-bold text-sm leading-tight">
                  Canteen
                </span>

                <span className="text-blue-100 text-xs">
                  Management System
                </span>

              </div>

            </div>

          </div>

          {/* RIGHT */}
          <div className="flex items-center gap-3">

            <button className="flex items-center gap-2 px-2 py-1 rounded-full bg-white/10 hover:bg-white/20 text-blue-50 border border-white/30 cursor-pointer">

              <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center">

                <span className="text-blue-600 font-bold text-sm">
                  I
                </span>

              </div>

            </button>

          </div>

        </div>

      </header>

      {/* TOP NAVIGATION */}

      <nav className="sticky top-0 z-50 w-full flex items-center gap-0 px-3 md:px-6 py-0 overflow-x-auto bg-gradient-to-r from-blue-50 to-white border-b border-blue-200 shadow-sm">

        <button className="text-sm font-normal py-2 border-b-2 text-blue-600 border-blue-500 px-2 cursor-pointer">
          Canteen Config
        </button>


      </nav>

      {/* PAGE CONTENT */}

      <div className="max-w-7xl mx-auto p-6">

        {/* PAGE TITLE */}

        <div className="border-b border-slate-200 pb-4">
<h1 className="text-xl font-semibold text-slate-900">
  {isViewMode
    ? "View Record"
    : editId
    ? "Edit Record"
    : "Add Record"}
</h1>

<p className="text-sm text-slate-500">
  {isViewMode
    ? "View canteen record details"
    : editId
    ? "Update existing canteen record"
    : "Create a new canteen record"}
</p>

        </div>

        <div className="flex flex-col md:flex-row gap-6 mt-6">

          {/* SIDEBAR */}

          <aside className="w-full md:w-64">

  <nav className="p-4 space-y-3">
     <button
      className="w-full flex items-center gap-3 px-3 py-2 rounded-md text-sm font-medium bg-blue-100 text-blue-900"
    >
      📋 Meal Configuration
    </button>

  </nav>
          </aside>


  <main className="flex-1">
              <div className="rounded-lg bg-white border border-slate-200 shadow-sm">

  <div className="border-b border-slate-200 px-6 py-4">
    <h2 className="text-lg font-semibold text-slate-900">
      Organization & Meal config
    </h2>

    <p className="text-sm text-slate-500">
      Configure organization and meal config
    </p>
  </div>

  <div className="p-6">

    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">

          <div>
            <label className="text-sm font-medium text-slate-700">
              Organization Code 
            </label>
            <input
  type="text"
  placeholder="ORG-001"
  value={formData.organization.organizationCode}
  onChange={(e) =>
    setFormData({
      ...formData,
      organization: {
        ...formData.organization,
        organizationCode: e.target.value
      }
    })
  }
  readOnly={isViewMode}
  className={`mt-2 w-full rounded-lg px-4 py-2 border ${errors.organizationCode ? "border-red-500" : "border-slate-300"}`}
/>
{errors.organizationCode && (
  <p className="mt-1 text-xs text-red-600">
    {errors.organizationCode}
  </p>
)}
          </div>
         
          <div>
            <label className="text-sm font-medium text-slate-700">
              Subsidiary Code
            </label>

          <select
  value={formData.organization.subsidiaryCode}
  onChange={(e) =>
    setFormData({
      ...formData,
      organization: {
        ...formData.organization,
        subsidiaryCode: e.target.value,
      },
    })
  }
  disabled={isViewMode}
   className={`mt-2 w-full border border-slate-300 rounded-lg px-4 py-2 ${
    isViewMode
      ? "bg-gray-100 text-gray-500 cursor-not-allowed"
      : ""
  }`}
>
  <option value="">Select Subsidiary</option>
  <option value="SUB001">SUB001</option>
  <option value="SUB002">SUB002</option>
  <option value="SUB003">SUB003</option>
</select>
          </div>

          <div>
            <label className="text-sm font-medium text-slate-700">
              Location Code
            </label>

           <select
  value={formData.organization.locationCode}
  onChange={(e) =>
    setFormData({
      ...formData,
      organization: {
        ...formData.organization,
        locationCode: e.target.value,
      },
    })
  }
  disabled={isViewMode}
    className={`mt-2 w-full border border-slate-300 rounded-lg px-4 py-2 ${
    isViewMode
      ? "bg-gray-100 text-gray-500 cursor-not-allowed"
      : ""
  }`}
>
  <option value="">Select Location</option>
  <option value="LOC001">LOC001</option>
  <option value="LOC002">LOC002</option>
  <option value="LOC003">LOC003</option>
</select>
          </div>

        </div>
<div className="mt-8">
<div className="grid grid-cols-1 md:grid-cols-2 gap-5">

       {/* Meal config */}

      <div className="mt-6">
        <label className="text-sm font-medium text-slate-700">
          Day Of Week
        </label>
<select
  value={formData.mealConfig.dayOfWeek}
  onChange={(e) =>
    setFormData({
      ...formData,
      mealConfig: {
        ...formData.mealConfig,
        dayOfWeek: e.target.value
      }
    })
  }
  disabled={isViewMode}
  className={`mt-2 w-full border border-slate-300 rounded-lg px-4 py-2 ${
    isViewMode
      ? "bg-gray-100 text-gray-500 cursor-not-allowed"
      : ""
  }`}
>
  <option value="">Select Day</option>
  <option>Monday</option>
  <option>Tuesday</option>
  <option>Wednesday</option>
  <option>Thursday</option>
  <option>Friday</option>
  <option>Saturday</option>
  <option>Sunday</option>
</select>
      </div>

      <div className="mt-6">
        <label className="text-sm font-medium text-slate-700">
          Meal Title
        </label>

        <input
          type="text"
          placeholder="Breakfast"
          value={formData.mealConfig.mealTitle}
          onChange={(e) =>
            setFormData({
              ...formData,
              mealConfig: {
                ...formData.mealConfig,
                mealTitle: e.target.value
              }
            })
          }
          readOnly={isViewMode}
          className="mt-2 w-full border border-slate-300 rounded-lg px-4 py-2"
        />
        {errors.mealTitle && (
  <p className="mt-1 text-xs text-red-600">
    {errors.mealTitle}
  </p>
)}
      </div>

      <div>
        <label className="text-sm font-medium text-slate-700">
          From Time
        </label>

        <input
          type="time"
          value={formData.mealConfig.fromTime}
          onChange={(e) =>
            setFormData({
              ...formData,
              mealConfig: {
                ...formData.mealConfig,
                fromTime: e.target.value
              }
            })
          }
          readOnly={isViewMode}
          className="mt-2 w-full border border-slate-300 rounded-lg px-4 py-2"
        />
      </div>

      <div>
        <label className="text-sm font-medium text-slate-700">
          To Time
        </label>

        <input
          type="time"
          value={formData.mealConfig.toTime}
          onChange={(e) =>
            setFormData({
              ...formData,
              mealConfig: {
                ...formData.mealConfig,
                toTime: e.target.value
              }
            })
          }
          readOnly={isViewMode}
          className="mt-2 w-full border border-slate-300 rounded-lg px-4 py-2"
        />
      </div>

      <div>
        <label className="text-sm font-medium text-slate-700">
          Rate
        </label>

        <input
          type="number"
          placeholder="100"
          value={formData.mealConfig.rate}
          onChange={(e) =>
            setFormData({
              ...formData,
              mealConfig: {
                ...formData.mealConfig,
                rate: e.target.value
              }
            })
          }
          readOnly={isViewMode}
          className="mt-2 w-full border border-slate-300 rounded-lg px-4 py-2"
        />
      </div>

      <div>
        <label className="text-sm font-medium text-slate-700">
          Subsidy Percentage
        </label>

        <input
          type="number"
          placeholder="20"
          value={formData.mealConfig.subsidyPercentage}
          onChange={(e) =>
            setFormData({
              ...formData,
              mealConfig: {
                ...formData.mealConfig,
                subsidyPercentage: e.target.value
              }
            })
          }
          readOnly={isViewMode}
          className="mt-2 w-full border border-slate-300 rounded-lg px-4 py-2"
        />
      </div>

      <div>
  <label className="text-sm font-medium text-slate-700">
    Meals Served
  </label>

  <input
    type="text"
    placeholder="Idli, Dosa, Rice, Sambhar"
    value={formData.mealConfig.mealsServed}
    onChange={(e) =>
      setFormData({
        ...formData,
        mealConfig: {
          ...formData.mealConfig,
          mealsServed: e.target.value,
        },
      })
    }
    readOnly={isViewMode}
    className="mt-2 w-full border border-slate-300 rounded-lg px-4 py-2"
  />
</div>

    </div>
    </div>

  </div>

  <div className="border-t px-6 py-4 flex justify-end">

    {!isViewMode && (
      <button
        onClick={saveRecord}
        className="bg-green-600 hover:bg-green-700 text-white px-5 py-2 rounded-lg"
      >
        {editId ? "Update Record" : "Save Record"}
      </button>
    )}

  </div>

</div>
</main>
            

        </div>

      </div>

    </div>
  );
}





