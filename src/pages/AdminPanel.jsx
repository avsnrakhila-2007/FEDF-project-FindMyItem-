import React, { useState } from "react";

export default function AdminPanel() {
  const [users, setUsers] = useState([
    { name: "Admin", role: "Administrator" },
    { name: "Manager", role: "Manager" },
    { name: "Reception", role: "Receptionist" },
  ]);

  const [newUser, setNewUser] = useState({
    name: "",
    role: "",
  });

  const addUser = (e) => {
    e.preventDefault();

    if (newUser.name && newUser.role) {
      setUsers([...users, newUser]);

      alert("User Added Successfully!");

      setNewUser({
        name: "",
        role: "",
      });
    } else {
      alert("Please fill all fields");
    }
  };

  const removeUser = (index) => {
    const updatedUsers = users.filter(
      (_, i) => i !== index
    );

    setUsers(updatedUsers);

    alert("User Removed Successfully!");
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        backgroundImage:
          "url('https://images.unsplash.com/photo-1497366754035-f200968a6e72')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        padding: "30px",
      }}
    >
      <div
        className="card p-4 shadow-lg"
        style={{
          background: "rgba(255,255,255,0.88)",
          backdropFilter: "blur(10px)",
          borderRadius: "20px",
        }}
      >
        <h2 className="text-primary mb-4">
          👨‍💼 Admin Panel
        </h2>

        <div className="row mb-4">

          <div className="col-md-4">
            <div className="card p-3 text-center">
              <h4>Total Users</h4>
              <h2>{users.length}</h2>
            </div>
          </div>

          <div className="col-md-4">
            <div className="card p-3 text-center">
              <h4>Departments</h4>
              <h2>5</h2>
            </div>
          </div>

          <div className="col-md-4">
            <div className="card p-3 text-center">
              <h4>Active Staff</h4>
              <h2>{users.length}</h2>
            </div>
          </div>

        </div>

        <div className="card p-3 mb-4">
          <h4>Add New User</h4>

          <form onSubmit={addUser}>
            <div className="row">

              <div className="col-md-5">
                <input
                  className="form-control"
                  placeholder="User Name"
                  value={newUser.name}
                  onChange={(e) =>
                    setNewUser({
                      ...newUser,
                      name: e.target.value,
                    })
                  }
                />
              </div>

              <div className="col-md-5">
                <input
                  className="form-control"
                  placeholder="Role"
                  value={newUser.role}
                  onChange={(e) =>
                    setNewUser({
                      ...newUser,
                      role: e.target.value,
                    })
                  }
                />
              </div>

              <div className="col-md-2">
                <button
                  className="btn btn-primary w-100"
                  type="submit"
                >
                  Add
                </button>
              </div>

            </div>
          </form>
        </div>

        <div className="card p-3">
          <h4>User Management</h4>

          <table className="table table-striped">

            <thead>
              <tr>
                <th>Name</th>
                <th>Role</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {users.map((user, index) => (
                <tr key={index}>
                  <td>{user.name}</td>

                  <td>{user.role}</td>

                  <td>
                    <button
                      className="btn btn-danger btn-sm"
                      onClick={() =>
                        removeUser(index)
                      }
                    >
                      Remove
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>

          </table>
        </div>

      </div>
    </div>
  );
}