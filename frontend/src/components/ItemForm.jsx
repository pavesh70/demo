import React, { useState } from "react";

function ItemForm({ onAdd }) {
  const [formData, setFormData] = useState({
    name: "",
    quantity: "",
    price: "",
    category: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.quantity || !formData.price || !formData.category) {
      alert("Please fill in all fields");
      return;
    }
    onAdd(formData);
    setFormData({ name: "", quantity: "", price: "", category: "" });
  };

  return (
    <div className="form-section">
      <h2>Add New Item</h2>
      <div className="form-group">
        <label>Item Name</label>
        <input
          type="text"
          name="name"
          value={formData.name}
          onChange={handleChange}
          placeholder="e.g. Laptop"
        />
      </div>
      <div className="form-group">
        <label>Quantity</label>
        <input
          type="number"
          name="quantity"
          value={formData.quantity}
          onChange={handleChange}
          placeholder="e.g. 5"
        />
      </div>
      <div className="form-group">
        <label>Price (LKR)</label>
        <input
          type="number"
          name="price"
          value={formData.price}
          onChange={handleChange}
          placeholder="e.g. 1200"
        />
      </div>
      <div className="form-group">
        <label>Category</label>
        <select name="category" value={formData.category} onChange={handleChange}>
          <option value="">Select category</option>
          <option value="Electronics">Electronics</option>
          <option value="Clothing">Clothing</option>
          <option value="Food">Food</option>
          <option value="Furniture">Furniture</option>
          <option value="Other">Other</option>
        </select>
      </div>

      <button className="btn btn-submit" onClick={handleSubmit}>
        Add Item
      </button>
    </div>
  );
}

export default ItemForm;
