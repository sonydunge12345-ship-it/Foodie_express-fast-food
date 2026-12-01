
import { useState } from "react";
import { products as initialProducts } from "../data/products";

function AdminProducts() {
  const [productList, setProductList] = useState(() => {
    return JSON.parse(localStorage.getItem("foodieAdminProducts")) ||
      initialProducts;
  });

  const [form, setForm] = useState({
    name: "",
    category: "Veg Noodles",
    price: "",
    image: "",
    description: "",
  });

  const [editId, setEditId] = useState(null);

  function saveProducts(updated) {
    setProductList(updated);
    localStorage.setItem("foodieAdminProducts", JSON.stringify(updated));
  }

  function handleSubmit(e) {
    e.preventDefault();

    const productData = {
      ...form,
      id: editId || Date.now(),
      price: Number(form.price),
      rating: 4.5,
      featured: false,
    };

    if (editId) {
      saveProducts(
        productList.map((p) =>
          p.id === editId ? productData : p
        )
      );
    } else {
      saveProducts([...productList, productData]);
    }

    setForm({
      name: "",
      category: "Veg Noodles",
      price: "",
      image: "",
      description: "",
    });

    setEditId(null);
  }

  function editProduct(product) {
    setEditId(product.id);
    setForm({
      name: product.name,
      category: product.category,
      price: product.price,
      image: product.image,
      description: product.description || "",
    });
  }

  function deleteProduct(id) {
    if (!window.confirm("Are you sure you want to delete this product?")) {
      return;
    }

    saveProducts(productList.filter((p) => p.id !== id));
  }

  return (
    <div className="admin-content">
      <h2>Manage Products</h2>

      <form className="admin-product-form" onSubmit={handleSubmit}>
        <h3>{editId ? "Edit Product" : "Add New Product"}</h3>

        <input
          placeholder="Product Name"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          required
        />

        <select
          value={form.category}
          onChange={(e) => setForm({ ...form, category: e.target.value })}
        >
          <option>Veg Noodles</option>
          <option>Non-Veg Noodles</option>
          <option>Veg Fried Rice</option>
          <option>Non-Veg Fried Rice</option>
          <option>Manchurian</option>
          <option>Cool Drinks</option>
        </select>

        <input
          type="number"
          placeholder="Price"
          min="1"
          value={form.price}
          onChange={(e) => setForm({ ...form, price: e.target.value })}
          required
        />

        <input
          placeholder="Product Image URL"
          value={form.image}
          onChange={(e) => setForm({ ...form, image: e.target.value })}
          required
        />

        <textarea
          placeholder="Product Description"
          value={form.description}
          onChange={(e) =>
            setForm({ ...form, description: e.target.value })
          }
        />

        <button type="submit">
          {editId ? "Update Product" : "Add Product"}
        </button>

        {editId && (
          <button
            type="button"
            onClick={() => {
              setEditId(null);
              setForm({
                name: "",
                category: "Veg Noodles",
                price: "",
                image: "",
                description: "",
              });
            }}
          >
            Cancel Edit
          </button>
        )}
      </form>

      <div className="admin-table-wrapper">
        <table className="admin-table">
          <thead>
            <tr>
              <th>Image</th>
              <th>Product</th>
              <th>Category</th>
              <th>Price</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {productList.map((product) => (
              <tr key={product.id}>
                <td>
                  <img
                    src={product.image}
                    alt={product.name}
                    className="admin-product-image"
                  />
                </td>
                <td>{product.name}</td>
                <td>{product.category}</td>
                <td>₹{product.price}</td>
                <td>
                  <button onClick={() => editProduct(product)}>
                    Edit
                  </button>
                  <button onClick={() => deleteProduct(product.id)}>
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default AdminProducts;
