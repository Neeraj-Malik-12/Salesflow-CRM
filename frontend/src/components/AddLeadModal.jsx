import { useState } from "react";

function AddLeadModal({ onAdd }) {

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    status: "NEW"
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onAdd(formData);

    setFormData({
      name: "",
      email: "",
      company: "",
      status: "NEW"
    });
  };

  return (
    <div className="bg-white rounded-xl shadow p-6 mb-8">

      <h3 className="text-xl font-bold mb-4">
        Add New Lead
      </h3>

      <form
        onSubmit={handleSubmit}
        className="grid md:grid-cols-4 gap-4"
      >

        <input
          type="text"
          name="name"
          placeholder="Name"
          value={formData.name}
          onChange={handleChange}
          className="border p-2 rounded"
          required
        />

        <input
          type="email"
          name="email"
          placeholder="Email"
          value={formData.email}
          onChange={handleChange}
          className="border p-2 rounded"
          required
        />

        <input
          type="text"
          name="company"
          placeholder="Company"
          value={formData.company}
          onChange={handleChange}
          className="border p-2 rounded"
          required
        />

        <button
          type="submit"
          className="bg-blue-600 text-white rounded px-4 py-2"
        >
          Add Lead
        </button>

      </form>

    </div>
  );
}

export default AddLeadModal;