import React, { useState } from "react";

export default function TrialsPage() {
  const [trials, setTrials] = useState([
    {
      id: 1,
      title: "Elite Basketball Assessment",
      sport: "Basketball",
      location: "City Sports Arena",
      date: "2025-09-20",
      startTime: "10:00",
      endTime: "12:00",
      skill: "Intermediate",
      maxParticipants: 20,
      currentParticipants: 12,
    },
    {
      id: 2,
      title: "Tennis Summer Tryouts",
      sport: "Tennis",
      location: "Greenfield Courts",
      date: "2025-09-22",
      startTime: "15:30",
      endTime: "17:00",
      skill: "Beginner",
      maxParticipants: 16,
      currentParticipants: 8,
    },
  ]);

  const [formData, setFormData] = useState({
    title: "",
    sport: "",
    location: "",
    date: "",
    startTime: "",
    endTime: "",
    skill: "",
    requirements: "",
    description: "",
  });

  // Check for overlapping trials
  const isOverlapping = () => {
    return trials.some((trial) => {
      if (trial.date !== formData.date) return false;

      const newStart = formData.startTime;
      const newEnd = formData.endTime;

      return (
        (newStart >= trial.startTime && newStart < trial.endTime) ||
        (newEnd > trial.startTime && newEnd <= trial.endTime) ||
        (newStart <= trial.startTime && newEnd >= trial.endTime)
      );
    });
  };

  const handleCreateTrial = () => {
    if (isOverlapping()) {
      alert("This trial overlaps with an existing trial!");
      return;
    }

    setTrials([
      ...trials,
      {
        ...formData,
        id: trials.length + 1,
        currentParticipants: 0,
        maxParticipants: 20,
      },
    ]);

    alert("Trial created successfully!");

    setFormData({
      title: "",
      sport: "",
      location: "",
      date: "",
      startTime: "",
      endTime: "",
      skill: "",
      requirements: "",
      description: "",
    });
  };

  return (
    <div className="text-white p-8">
      {/* Page Title */}
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-semibold">Trials & Tryouts</h2>
      </div>
      <p className="text-gray-400 mb-6">Post new trials</p>

      {trials.length > 0 && (
        <div className="mb-10">
          <h3 className="text-lg font-semibold mb-4">Existing Trials</h3>
          <div className="grid gap-6 md:grid-cols-2">
            {trials.map((trial) => (
              <div
                key={trial.id}
                className="bg-slate-800 rounded-xl shadow-lg p-6 border border-slate-700 hover:border-green-500 transition"
              >
                <h4 className="text-xl font-semibold mb-2">{trial.title}</h4>
                <p className="text-gray-400 mb-1">
                  <span className="font-medium text-white">Sport:</span> {trial.sport}
                </p>
                <p className="text-gray-400 mb-1">
                  <span className="font-medium text-white">Location:</span> {trial.location}
                </p>
                <p className="text-gray-400 mb-1">
                  <span className="font-medium text-white">Date:</span> {trial.date} —{" "}
                  {trial.startTime} to {trial.endTime}
                </p>
                <p className="text-gray-400 mb-1">
                  <span className="font-medium text-white">Skill Level:</span> {trial.skill}
                </p>
                <p className="text-gray-400 mb-4">
                  <span className="font-medium text-white">Participants:</span>{" "}
                  {trial.currentParticipants}/{trial.maxParticipants}
                </p>
                
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Create New Trial Card */}
      <div className="bg-slate-800 rounded-xl shadow-lg p-6 border border-slate-700 mb-6">
        <h3 className="text-lg font-semibold mb-4">Create New Trial</h3>

        {/* Form Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Trial Title */}
          <div>
            <label className="block text-sm text-gray-400">Trial Title</label>
            <input
              type="text"
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              placeholder="e.g., Elite Basketball Assessment"
              className="mt-1 w-full h-[48px] p-3 rounded-lg bg-slate-700 text-white border border-slate-600 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500 transition"
            />
          </div>

          {/* Sport */}
          <div>
            <label className="block text-sm text-gray-400">Sport</label>
            <select
              value={formData.sport}
              onChange={(e) => setFormData({ ...formData, sport: e.target.value })}
              className="mt-1 w-full h-[48px] p-3 rounded-lg bg-slate-700 text-white border border-slate-600 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500 hover:bg-slate-600 transition cursor-pointer"
            >
              <option value="">Select sport</option>
              <option>Basketball</option>
              <option>Tennis</option>
              <option>Soccer</option>
              <option>Swimming</option>
            </select>
          </div>

          {/* Location */}
          <div>
            <label className="block text-sm text-gray-400">Location</label>
            <input
              type="text"
              value={formData.location}
              onChange={(e) => setFormData({ ...formData, location: e.target.value })}
              placeholder="Venue name or address"
              className="mt-1 w-full h-[48px] p-3 rounded-lg bg-slate-700 text-white border border-slate-600 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500 transition"
            />
          </div>

          {/* Date */}
          <div>
            <label className="block text-sm text-gray-400">Date</label>
            <input
              type="date"
              value={formData.date}
              onChange={(e) => setFormData({ ...formData, date: e.target.value })}
              className="mt-1 w-full h-[48px] p-3 rounded-lg bg-slate-700 text-white border border-slate-600 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500 transition"
            />
          </div>

          {/* Start Time */}
          <div>
            <label className="block text-sm text-gray-400">Start Time</label>
            <input
              type="time"
              value={formData.startTime}
              onChange={(e) => setFormData({ ...formData, startTime: e.target.value })}
              className="mt-1 w-full h-[48px] p-3 rounded-lg bg-slate-700 text-white border border-slate-600 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500 transition"
            />
          </div>

          {/* End Time */}
          <div>
            <label className="block text-sm text-gray-400">End Time</label>
            <input
              type="time"
              value={formData.endTime}
              onChange={(e) => setFormData({ ...formData, endTime: e.target.value })}
              className="mt-1 w-full h-[48px] p-3 rounded-lg bg-slate-700 text-white border border-slate-600 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500 transition"
            />
          </div>

          {/* Skill Level */}
          <div>
            <label className="block text-sm text-gray-400">Skill Level</label>
            <select
              value={formData.skill}
              onChange={(e) => setFormData({ ...formData, skill: e.target.value })}
              className="mt-1 w-full h-[48px] p-3 rounded-lg bg-slate-700 text-white border border-slate-600 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500 hover:bg-slate-600 transition cursor-pointer"
            >
              <option>Beginner</option>
              <option>Intermediate</option>
              <option>Advanced</option>
            </select>
          </div>

          {/* Requirements */}
          <div className="md:col-span-2">
            <label className="block text-sm text-gray-400">
              Requirements (comma-separated)
            </label>
            <input
              type="text"
              value={formData.requirements}
              onChange={(e) => setFormData({ ...formData, requirements: e.target.value })}
              placeholder="e.g., Own equipment, 2+ years experience"
              className="mt-1 w-full h-[48px] p-3 rounded-lg bg-slate-700 text-white border border-slate-600 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500 transition"
            />
          </div>

          {/* Description */}
          <div className="md:col-span-2">
            <label className="block text-sm text-gray-400">Description</label>
            <textarea
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              placeholder="Describe what the trial will involve..."
              rows="4"
              className="mt-1 w-full p-3 rounded-lg bg-slate-700 text-white border border-slate-600 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500 transition"
            ></textarea>
          </div>
        </div>

        {/* Buttons */}
        <div className="flex justify-between items-center mt-6">
          <button
            onClick={handleCreateTrial}
            className="px-6 py-2 bg-green-500 text-black font-semibold rounded-lg shadow hover:bg-green-400 hover:translate-y-[2px] transition"
          >
            Create Trial
          </button>
          
        </div>
      </div>

      {/* Already Created Trials Section */}
      
    </div>
  );
}
