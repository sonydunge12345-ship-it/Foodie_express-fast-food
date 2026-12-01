
function AdminCustomers() {
  const customers = JSON.parse(
    localStorage.getItem("foodieUsers") || "[]"
  );

  return (
    <div className="admin-content">
      <h2>Manage Customers</h2>
      <p>Total Registered Customers: {customers.length}</p>

      {customers.length === 0 ? (
        <p className="admin-empty">No registered customers found.</p>
      ) : (
        <div className="admin-table-wrapper">
          <table className="admin-table">
            <thead>
              <tr>
                <th>S.No</th>
                <th>Customer Name</th>
                <th>Email Address</th>
              </tr>
            </thead>

            <tbody>
              {customers.map((customer, index) => (
                <tr key={customer.email || index}>
                  <td>{index + 1}</td>
                  <td>{customer.name}</td>
                  <td>{customer.email}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export default AdminCustomers;
