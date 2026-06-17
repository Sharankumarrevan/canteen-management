"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useSearchParams } from "next/navigation";

export default function AddRecord() {
  
    const [activeModule, setActiveModule] = useState(0);
    const searchParams = useSearchParams();  
    const editId = searchParams.get("id");
    const mode = searchParams.get("mode");
    const isViewMode = mode === "view";

    const [formData, setFormData] = useState({

  organization: {
    organizationCode: "",
    organizationName: "",
    subsidiaryCode: "",
    subsidiaryName: "",
    locationCode: "",
    locationName: ""
  },

  mealDetails: {
    mealTitle: "",
    mealsServed: ""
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

  employeeConsumption: {
    employeeId: "",
    consumptionDate: "",
    mealConsumed: "",
    numberOfTimes: ""
  },

  specialDays: {
    specialDay: "",
    specialDate: ""
  }

    });

    const [errors, setErrors] = useState<{ [key: string]: string }>({});

    const validateStep = () => {
      const nextErrors: { [key: string]: string } = {};

      if (activeModule === 0) {
        if (!formData.organization.organizationCode.trim()) {
          nextErrors.organizationCode = "This is required field";
        }
        if (!formData.organization.subsidiaryCode.trim()) {
          nextErrors.subsidiaryCode = "This is required field";
        }
        if (!formData.organization.locationCode.trim()) {
          nextErrors.locationCode = "This is required field";
        }
      }

      if (activeModule === 1) {
        if (!formData.mealDetails.mealTitle.trim()) {
          nextErrors.mealDetailsMealTitle = "This is required field";
        }
      }

      if (activeModule === 3) {
        if (!formData.employeeConsumption.employeeId.trim()) {
          nextErrors.employeeId = "This is required field";
        }
      }

      setErrors(nextErrors);
      return Object.keys(nextErrors).length === 0;
    };

    useEffect(() => {

  if (!editId) return;

  const records =
    JSON.parse(
      localStorage.getItem("canteenRecords") || "[]"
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

  const records =
    JSON.parse(
      localStorage.getItem(
        "canteenRecords"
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
      "canteenRecords",
      JSON.stringify(updatedRecords)
    );

  } else {

    const newRecord = {
      _id: Date.now().toString(),
      ...formData
    };

    records.push(newRecord);

    localStorage.setItem(
      "canteenRecords",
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
          Organization
        </button>

        <button className="text-sm font-normal py-2 border-b-2 text-gray-900 hover:text-blue-600 border-transparent px-2 cursor-pointer">
          Canteen Meals
        </button>

        <button className="text-sm font-normal py-2 border-b-2 text-gray-900 hover:text-blue-600 border-transparent px-2 cursor-pointer">
          Canteen Meals Details
        </button>

        <button className="text-sm font-normal py-2 border-b-2 text-gray-900 hover:text-blue-600 border-transparent px-2 cursor-pointer">
          Employee Meals Consumption
        </button>

        <button className="text-sm font-normal py-2 border-b-2 text-gray-900 hover:text-blue-600 border-transparent px-2 cursor-pointer">
          Special Days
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
      onClick={() => setActiveModule(0)}
      className={`w-full flex items-center gap-3 px-3 py-2 rounded-md text-sm font-medium cursor-pointer ${
        activeModule === 0
          ? "bg-blue-100 text-blue-900"
          : "hover:bg-gray-100"
      }`}
    >
      🏢 Organization
    </button>

    <button
      onClick={() => setActiveModule(1)}
      className={`w-full flex items-center gap-3 px-3 py-2 rounded-md text-sm font-medium cursor-pointer ${
        activeModule === 1
          ? "bg-blue-100 text-blue-900"
          : "hover:bg-gray-100"
      }`}
    >
      🍽 Meal Details
    </button>

    <button
      onClick={() => setActiveModule(2)}
      className={`w-full flex items-center gap-3 px-3 py-2 rounded-md text-sm font-medium cursor-pointer ${
        activeModule === 2
          ? "bg-blue-100 text-blue-900"
          : "hover:bg-gray-100"
      }`}
    >
      📋 Meal Configuration
    </button>

    <button
      onClick={() => setActiveModule(3)}
      className={`w-full flex items-center gap-3 px-3 py-2 rounded-md text-sm font-medium cursor-pointer ${
        activeModule === 3
          ? "bg-blue-100 text-blue-900"
          : "hover:bg-gray-100"
      }`}
    >
      👥 Employee Consumption
    </button>

    <button
      onClick={() => setActiveModule(4)}
      className={`w-full flex items-center gap-3 px-3 py-2 rounded-md text-sm font-medium cursor-pointer ${
        activeModule === 4
          ? "bg-blue-100 text-blue-900"
          : "hover:bg-gray-100"
      }`}
    >
      📅 Special Days
    </button>

  </nav>

          </aside>

          {/* RIGHT CONTENT PLACEHOLDER */}
            <main className="flex-1">

            {activeModule === 0 && (

                  <div className="rounded-lg bg-white border border-slate-200 shadow-sm">

                 <div className="border-b border-slate-200 px-6 py-4">

                     <h2 className="text-lg font-semibold text-slate-900">
                      Organization Setup
                     </h2>

        <p className="text-sm text-slate-500">
          Configure organization, subsidiary and location details
        </p>

      </div>

      <div className="p-6">

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">

          <div>
            <label className="text-sm font-medium text-slate-700">
              Organization Code <span className="text-red-500">*</span>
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
              <p className="mt-1 text-xs text-red-600">{errors.organizationCode}</p>
            )}
          </div>

          <div>
            <label className="text-sm font-medium text-slate-700">
              Organization Name
            </label>

            <input
  type="text"
  placeholder="ABC Pvt Ltd"
  value={formData.organization.organizationName}
  onChange={(e) =>
    setFormData({
      ...formData,
      organization: {
        ...formData.organization,
        organizationName: e.target.value
      }
    })
  }
  readOnly={isViewMode}
  className="mt-2 w-full border border-slate-300 rounded-lg px-4 py-2"
/>
          </div>

          <div>
            <label className="text-sm font-medium text-slate-700">
              Subsidiary Code <span className="text-red-500">*</span>
            </label>

            <input
              type="text"
              placeholder="SUB-001"
              value={formData.organization.subsidiaryCode}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  organization: {
                    ...formData.organization,
                    subsidiaryCode: e.target.value
                  }
                })
              }
              readOnly={isViewMode}
              className={`mt-2 w-full rounded-lg px-4 py-2 border ${errors.subsidiaryCode ? "border-red-500" : "border-slate-300"}`}
            />
            {errors.subsidiaryCode && (
              <p className="mt-1 text-xs text-red-600">{errors.subsidiaryCode}</p>
            )}
          </div>

          <div>
            <label className="text-sm font-medium text-slate-700">
              Subsidiary Name
            </label>

            <input
              type="text"
              placeholder="South Unit"
              value={formData.organization.subsidiaryName}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  organization: {
                    ...formData.organization,
                    subsidiaryName: e.target.value
                  }
                })
              }
              readOnly={isViewMode}
              className="mt-2 w-full border border-slate-300 rounded-lg px-4 py-2"
            />
          </div>

          <div>
            <label className="text-sm font-medium text-slate-700">
              Location Code <span className="text-red-500">*</span>
            </label>

            <input
              type="text"
              placeholder="LOC-001"
              value={formData.organization.locationCode}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  organization: {
                    ...formData.organization,
                    locationCode: e.target.value
                  }
                })
              }
              readOnly={isViewMode}
              className={`mt-2 w-full rounded-lg px-4 py-2 border ${errors.locationCode ? "border-red-500" : "border-slate-300"}`}
            />
            {errors.locationCode && (
              <p className="mt-1 text-xs text-red-600">{errors.locationCode}</p>
            )}
          </div>

          <div>
            <label className="text-sm font-medium text-slate-700">
              Location Name
            </label>

            <input
              type="text"
              placeholder="Bangalore"
              value={formData.organization.locationName}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  organization: {
                    ...formData.organization,
                    locationName: e.target.value
                  }
                })
              }
              readOnly={isViewMode}
              className="mt-2 w-full border border-slate-300 rounded-lg px-4 py-2"
            />
          </div>

        </div>

      </div>
       <div className="border-t px-6 py-4 flex justify-end">

    <button className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-lg text-sm">
      Save
    </button>

  </div>

    </div>

  )}


{/* module 1 :meals deatils*/}

  {activeModule === 1 && (

<div className="rounded-lg bg-white border border-slate-200 shadow-sm">

  <div className="border-b border-slate-200 px-6 py-4">

    <h2 className="text-lg font-semibold text-slate-900">
      Add Meal Details
    </h2>

    <p className="text-sm text-slate-500">
      Configure meals served in the canteen
    </p>

  </div>

  <div className="p-6">

    <div className="grid grid-cols-1 md:grid-cols-3 gap-5">

      <div>

        <label className="text-sm font-medium text-slate-700">
          Meal Title
          <span className="text-red-500">*</span>
        </label>

       <input
  type="text"
  placeholder="Breakfast"
  value={formData.mealDetails.mealTitle}
  onChange={(e) =>
    setFormData({
      ...formData,
      mealDetails: {
        ...formData.mealDetails,
        mealTitle: e.target.value
      }
    })
  }
  readOnly={isViewMode}
  className={`mt-2 w-full rounded-lg px-4 py-2 border ${errors.mealDetailsMealTitle ? "border-red-500" : "border-slate-300"}`}
/>
      {errors.mealDetailsMealTitle && (
        <p className="mt-1 text-xs text-red-600">{errors.mealDetailsMealTitle}</p>
      )}

      </div>

    </div>

    <div className="mt-6">

      <label className="text-sm font-medium text-slate-700">
        Meals Served
      </label>

      <textarea
  rows={4}
  placeholder="Idli, Dosa, Rice, Sambhar"
  value={formData.mealDetails.mealsServed}
  onChange={(e) =>
    setFormData({
      ...formData,
      mealDetails: {
        ...formData.mealDetails,
        mealsServed: e.target.value
      }
    })
  }
  readOnly={isViewMode}
  className="mt-2 w-full border border-slate-300 rounded-lg px-4 py-3"
/>

    </div>

  </div>
   <div className="border-t px-6 py-4 flex justify-end">

    <button className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-lg text-sm">
      Save
    </button>

  </div>

</div>

  )}

  {/* module 2 :meal configuration */}
  {activeModule === 2 && (

<div className="rounded-lg bg-white border border-slate-200 shadow-sm">

  <div className="border-b border-slate-200 px-6 py-4">

    <h2 className="text-lg font-semibold text-slate-900">
      Meal Configuration
    </h2>

    <p className="text-sm text-slate-500">
      Configure meals served in the canteen
    </p>

  </div>

  <div className="p-6">

    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

      <div>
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
  className="mt-2 w-full border border-slate-300 rounded-lg px-4 py-2"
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

      <div>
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

    </div>

    <div className="mt-5">

      <label className="text-sm font-medium text-slate-700">
        Meals Served
      </label>

      <textarea
        rows={4}
        placeholder="Idli, Dosa, Rice, Sambhar"
        value={formData.mealConfig.mealsServed}
        onChange={(e) =>
          setFormData({
            ...formData,
            mealConfig: {
              ...formData.mealConfig,
              mealsServed: e.target.value
            }
          })
        }
        readOnly={isViewMode}
        className="mt-2 w-full border border-slate-300 rounded-lg px-4 py-3"
      />

    </div>

  </div>

  <div className="border-t px-6 py-4 flex justify-end">

    <button className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-lg text-sm cursor-pointer">
      Save
    </button>

  </div>

</div>

  )}
 
 {/* Employee Consumption Module */}

{activeModule === 3 && (

<div className="rounded-lg bg-white border border-slate-200 shadow-sm">

  <div className="border-b border-slate-200 px-6 py-4">

    <h2 className="text-lg font-semibold text-slate-900">
      Employee Meals Consumption
    </h2>

    <p className="text-sm text-slate-500">
      Track employee meal consumption details
    </p>

  </div>

  <div className="p-6">

    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

      {/* Employee ID */}

      <div>

        <label className="text-sm font-medium text-slate-700">
          Employee ID
          <span className="text-red-500">*</span>
        </label>

        <input
  type="text"
  placeholder="EMP001"
  value={formData.employeeConsumption.employeeId}
  onChange={(e) =>
    setFormData({
      ...formData,
      employeeConsumption: {
        ...formData.employeeConsumption,
        employeeId: e.target.value
      }
    })
  }
  readOnly={isViewMode}
  className={`mt-2 w-full rounded-lg px-4 py-2 border ${errors.employeeId ? "border-red-500" : "border-slate-300"}`}
/>
        {errors.employeeId && (
          <p className="mt-1 text-xs text-red-600">{errors.employeeId}</p>
        )}

      </div>

      {/* Consumption Date */}

      <div>

        <label className="text-sm font-medium text-slate-700">
          Consumption Date
          <span className="text-red-500">*</span>
        </label>

        <input
          type="date"
          value={formData.employeeConsumption.consumptionDate}
          onChange={(e) =>
            setFormData({
              ...formData,
              employeeConsumption: {
                ...formData.employeeConsumption,
                consumptionDate: e.target.value
              }
            })
          }
          readOnly={isViewMode}
          className="mt-2 w-full border border-slate-300 rounded-lg px-4 py-2"
        />

      </div>

      {/* Meal Consumed */}

      <div>

        <label className="text-sm font-medium text-slate-700">
          Meal Consumed
          <span className="text-red-500">*</span>
        </label>

       <input
  type="text"
  placeholder="Breakfast"
  value={formData.employeeConsumption.mealConsumed}
  onChange={(e) =>
    setFormData({
      ...formData,
      employeeConsumption: {
        ...formData.employeeConsumption,
        mealConsumed: e.target.value
      }
    })
  }
  readOnly={isViewMode}
  className="mt-2 w-full border border-slate-300 rounded-lg px-4 py-2"
/>

      </div>

      {/* Number Of Times */}

      <div>

        <label className="text-sm font-medium text-slate-700">
          Number Of Times
          <span className="text-red-500">*</span>
        </label>

        <input
          type="number"
          min="1"
          placeholder="1"
          value={formData.employeeConsumption.numberOfTimes}
          onChange={(e) =>
            setFormData({
              ...formData,
              employeeConsumption: {
                ...formData.employeeConsumption,
                numberOfTimes: e.target.value
              }
            })
          }
          readOnly={isViewMode}
          className="mt-2 w-full border border-slate-300 rounded-lg px-4 py-2"
        />

      </div>

    </div>

  </div>

  <div className="border-t px-6 py-4 flex justify-end">

    <button className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-lg text-sm cursor-pointer">
      Save
    </button>

  </div>

</div>

)}

{/* Special Days Module */}

{activeModule === 4 && (

<div className="rounded-lg bg-white border border-slate-200 shadow-sm">

  <div className="border-b border-slate-200 px-6 py-4">

    <h2 className="text-lg font-semibold text-slate-900">
      Special Days
    </h2>

    <p className="text-sm text-slate-500">
      Configure special canteen days
    </p>

  </div>

  <div className="p-6">

    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

      {/* Special Day */}

      <div>

        <label className="text-sm font-medium text-slate-700">
          Special Day
          <span className="text-red-500">*</span>
        </label>

        <input
          type="text"
          placeholder="Independence Day"
          value={formData.specialDays.specialDay}
          onChange={(e) =>
            setFormData({
              ...formData,
              specialDays: {
                ...formData.specialDays,
                specialDay: e.target.value
              }
            })
          }
          readOnly={isViewMode}
          className="mt-2 w-full border border-slate-300 rounded-lg px-4 py-2"
        />

      </div>

      {/* Special Date */}

      <div>

        <label className="text-sm font-medium text-slate-700">
          Special Date
          <span className="text-red-500">*</span>
        </label>

       <input
  type="date"
  value={formData.specialDays.specialDate}
  onChange={(e) =>
    setFormData({
      ...formData,
      specialDays: {
        ...formData.specialDays,
        specialDate: e.target.value
      }
    })
  }
  readOnly={isViewMode}
  className="mt-2 w-full border border-slate-300 rounded-lg px-4 py-2"
/>

      </div>

    </div>

  </div>

  <div className="border-t px-6 py-4 flex justify-end">

    <button className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-lg text-sm cursor-pointer">
      Save
    </button>

  </div>

</div>

)}
 <div className="flex justify-between mt-6">

    {activeModule > 0 && (
      <button
        onClick={() => setActiveModule((prev) => prev - 1)}
        className="px-4 py-2 bg-gray-200 rounded-lg cursor-pointer"
      >
        ← Back
      </button>
    )}

    <div className="ml-auto">

      {activeModule < 4 && (
        <button
          onClick={() => {
            if (!validateStep()) return;
            setActiveModule((prev) => prev + 1);
          }}
          className="px-4 py-2 bg-blue-600 text-white rounded-lg cursor-pointer"
        >
          Continue →
        </button>
      )}

      {activeModule === 4 && (
        !isViewMode && (
          <button
            onClick={saveRecord}
            className="px-4 py-2 bg-green-600 text-white rounded-lg"
          >
            {editId ? "Update Record" : "Save Record"}
          </button>
        )
      )}

    </div>

  </div>

            </main>
            

        </div>

      </div>

    </div>
  );
}