import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import Cookies from "js-cookie";

const EditJob = () => {
  const { id } = useParams(); // get job id from path
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    title: "",
    company_name: "",
    job_role: "",
    icon: "",
    description: "",
    long_description: "",
    skills: "",
    package: "",
    applyLink: "",
  });

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  // Load existing job data
  useEffect(() => {
    const fetchJob = async () => {
      try {
        const token = Cookies.get("token");
        const res = await fetch(`http://localhost:4000/jobs/${id}`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });
        const data = await res.json();
        if (res.ok) {
          setFormData({
            title: data.title || "",
            company_name: data.company_name || "",
            job_role: data.job_role || "",
            icon: data.icon || "",
            description: data.description || "",
            long_description: data.long_description || "",
            skills: data.skills || "",
            package: data.package || "",
            applyLink: data.applyLink || "",
          });
        } else {
          setMessage(data.message || "Failed to load job");
        }
      } catch (err) {
        setMessage("Network error");
      }
    };
    fetchJob();
  }, [id]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    try {
      const token = Cookies.get("token");
      const res = await fetch(`http://localhost:4000/jobs/edit/${id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(formData),
      });
      const data = await res.json();

      if (res.ok) {
        setMessage("Job updated successfully");
        // Optional: redirect after success
        setTimeout(() => navigate("/admin"), 1000);
      } else {
        setMessage(data.message || "Update failed");
      }
    } catch (err) {
      setMessage("Network error");
    }

    setLoading(false);
  };

  return (
    <div className="min-h-[calc(100vh-60px)] bg-white lg:bg-gray-50 p-2 flex justify-center lg:items-center">
      <div className="w-full max-w-4xl bg-white rounded-xl p-8 lg:shadow-sm h-full">
        <h1 className="text-2xl font-semibold mb-6 text-black">Edit Job</h1>

        <form
          onSubmit={handleSubmit}
          className="grid gap-4 sm:grid-cols-1 lg:grid-cols-2"
        >
          {/* Reuse same form fields as PostJobs */}
          {/* Job Title */}
          <div className="flex flex-col">
            <label className="text-sm font-medium mb-1 text-gray-800">
              Job Title
            </label>
            <input
              name="title"
              value={formData.title}
              onChange={handleChange}
              required
              className="w-full border border-gray-400 px-3 py-2 rounded-md text-black focus:border-black focus:border-2 outline-none"
            />
          </div>

          {/* Company Name */}
          <div className="flex flex-col">
            <label className="text-sm font-medium mb-1 text-gray-800">
              Company Name
            </label>
            <input
              name="company_name"
              value={formData.company_name}
              onChange={handleChange}
              required
              className="w-full border border-gray-400 px-3 py-2 rounded-md text-black focus:border-black focus:border-2 outline-none"
            />
          </div>

          {/* Job Role */}
          <div className="flex flex-col">
            <label className="text-sm font-medium mb-1 text-gray-800">
              Job Role
            </label>
            <select
              name="job_role"
              value={formData.job_role}
              onChange={handleChange}
              className="w-full border border-gray-400 px-3 py-2 rounded-md text-black focus:border-black focus:border-2 outline-none"
            >
              <option value="">Select a role</option>
              <option value="frontend">Frontend</option>
              <option value="backend">Backend</option>
              <option value="full-stack">Full-Stack</option>
              <option value="other">Other</option>
            </select>
          </div>

          {/* Icon */}
          <div className="flex flex-col">
            <label className="text-sm font-medium mb-1 text-gray-800">
              Icon
            </label>
            <input
              name="icon"
              value={formData.icon}
              onChange={handleChange}
              className="w-full border border-gray-400 px-3 py-2 rounded-md text-black focus:border-black focus:border-2 outline-none"
            />
          </div>

          {/* Description */}
          <div className="flex flex-col col-span-full">
            <label className="text-sm font-medium mb-1 text-gray-800">
              Short Description
            </label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              required
              className="w-full border border-gray-400 px-3 py-2 rounded-md text-black focus:border-black focus:border-2 outline-none"
            />
          </div>

          {/* Long Description */}
          <div className="flex flex-col col-span-full">
            <label className="text-sm font-medium mb-1 text-gray-800">
              Detailed Description
            </label>
            <textarea
              name="long_description"
              value={formData.long_description}
              onChange={handleChange}
              className="w-full border border-gray-400 px-3 py-2 rounded-md text-black focus:border-black focus:border-2 outline-none"
            />
          </div>

          {/* Skills */}
          <div className="flex flex-col">
            <label className="text-sm font-medium mb-1 text-gray-800">
              Skills
            </label>
            <input
              name="skills"
              value={formData.skills}
              onChange={handleChange}
              className="w-full border border-gray-400 px-3 py-2 rounded-md text-black focus:border-black focus:border-2 outline-none"
            />
          </div>

          {/* Package */}
          <div className="flex flex-col">
            <label className="text-sm font-medium mb-1 text-gray-800">
              Package
            </label>
            <input
              name="package"
              value={formData.package}
              onChange={handleChange}
              required
              className="w-full border border-gray-400 px-3 py-2 rounded-md text-black focus:border-black focus:border-2 outline-none"
            />
          </div>

          {/* Apply Link */}
          <div className="flex flex-col col-span-full">
            <label className="text-sm font-medium mb-1 text-gray-800">
              Apply Link
            </label>
            <input
              name="applyLink"
              value={formData.applyLink}
              onChange={handleChange}
              required
              className="w-full border border-gray-400 px-3 py-2 rounded-md text-black focus:border-black focus:border-2 outline-none"
            />
          </div>

          {/* Message */}
          {message && (
            <p className="text-sm text-green-600 col-span-full">{message}</p>
          )}

          {/* Submit */}
          <button
            type="submit"
            disabled={loading}
            className="w-full col-span-full bg-black text-white py-2 rounded-md font-bold"
          >
            {loading ? "Updating..." : "Update Job"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default EditJob;
