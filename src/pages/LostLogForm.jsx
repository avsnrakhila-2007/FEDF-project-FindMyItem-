import React, { useState } from "react";

export default function LostLogForm({ onSave }) {
  const [formData, setFormData] = useState({
    guestName: "",
    roomNumber: "",
    itemName: "",
    category: "",
    dateLost: "",
    description: "",
    contact: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    onSave(formData);

    alert(
      `Lost Item Report Submitted!\nGuest: ${formData.guestName}\nItem: ${formData.itemName}`
    );

    setFormData({
      guestName: "",
      roomNumber: "",
      itemName: "",
      category: "",
      dateLost: "",
      description: "",
      contact: "",
    });
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        backgroundImage:
          "url('https://images.unsplash.com/photo-1566073771259-6a8506099945')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        padding: "20px",
      }}
    >
      <div
        className="card p-4"
        style={{
          background: "rgba(255,255,255,0.88)",
          backdropFilter: "blur(10px)",
          borderRadius: "25px",
        }}
      >
       <h3 className="text-primary mb-4">
  📝 Lost Item Registration
</h3>

        <form onSubmit={handleSubmit}>
          <div className="row g-4">
            <div className="col-md-6">
              <input
                className="form-control form-control-lg"
                name="guestName"
                placeholder="Guest Name"
                value={formData.guestName}
                onChange={handleChange}
                required
              />
            </div>

            <div className="col-md-6">
              <input
                className="form-control form-control-lg"
                name="roomNumber"
                placeholder="Room Number"
                value={formData.roomNumber}
                onChange={handleChange}
                required
              />
            </div>

            <div className="col-md-6">
              <input
                className="form-control form-control-lg"
                name="itemName"
                placeholder="Item Name"
                value={formData.itemName}
                onChange={handleChange}
                required
              />
            </div>

            <div className="col-md-6">
              <select
                className="form-select form-select-lg"
                name="category"
                value={formData.category}
                onChange={handleChange}
                required
              >
                <option value="">Select Category</option>
                <option value="Electronics">Electronics</option>
                <option value="Keys">Keys</option>
                <option value="Accessories">Accessories</option>
                <option value="Clothes">Clothes</option>
                <option value="Documents">Documents</option>
                <option value="Bags & Luggage">
                  Bags & Luggage
                </option>
                <option value="Other">Other</option>
              </select>
            </div>

            <div className="col-md-6">
              <input
                type="date"
                className="form-control form-control-lg"
                name="dateLost"
                value={formData.dateLost}
                onChange={handleChange}
                required
              />
            </div>

            <div className="col-md-6">
              <input
                className="form-control form-control-lg"
                name="contact"
                placeholder="Contact Number"
                value={formData.contact}
                onChange={handleChange}
                required
              />
            </div>

            <div className="col-12">
              <textarea
                className="form-control form-control-lg"
                rows="5"
                name="description"
                placeholder="Item Description"
                value={formData.description}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          <button
            type="submit"
            className="btn btn-primary btn-lg mt-4"
          >
            Submit Lost Item
          </button>
        </form>
      </div>
    </div>
  );
}