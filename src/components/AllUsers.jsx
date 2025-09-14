import React, { useEffect, useState } from "react";
import Navbar from "./Navbar";
import { toast } from "react-hot-toast";

const AllUsers = () => {
  const [users, setUsers] = useState([]);
  const [editUser, setEditUser] = useState(null);

  async function getAllUser  ()  {
    const res = await fetch("http://localhost:5000/users");
    const data = await res.json();
    setUsers(data);
  };

  useEffect(() => {
    getAllUser();
  }, []);

  const handleDelete = async (id) => {
    const res = await fetch(`http://localhost:5000/users/${id}`, {
      method: "DELETE",
    });
    if (res.ok) {
      toast.success("Deleted Successfully");
      getAllUser();
    } else {
      toast.error("user not deleted");
    }
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    const res = await fetch(`http://localhost:5000/users/${editUser.id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(editUser),
    });
    if (res.ok) {
      toast.success("User Details Updated");
      setEditUser(null);
      getAllUser();
    } else {
      toast.error("Update Failed");
    }
  };
  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <h2 className="text-3xl font-bold text-center mt-8 text-blue-600">
        All User
      </h2>
      <div className="grid grid-cols-1 gap-6 p-8">
        {users.length > 0 ? (
          users.map((user) => (
            <div
              key={user.id}
              className="bg-white flex justify-between shadow-lg rounded-2xl p-6 hover:shadow-xl transition-shadow"
            >
              <div className="flex-grow">
                <h3 className="text-xl font-semibold text-gray-800">
                  {user.name}
                </h3>
                <p className="text-gray-600">{user.email}</p>
              </div>
              <div className="flex space-x-2">
                <button
                  onClick={() => setEditUser(user)}
                  className="bg-blue-400 text-white px-4 py-1 rounded-full cursor-pointer hover:bg-blue-500 transition"
                >
                  Edit
                </button>
                <button
                  className="bg-blue-400 text-white px-4 py-1 rounded-full cursor-pointer hover:bg-blue-500 transition"
                  onClick={() => handleDelete(user.id)}
                >
                  Delete
                </button>
              </div>
            </div>
          ))
        ) : (
          <p className="text-center text-gray-500 col-span-full">
            User Not Found
          </p>
        )}
      </div>

      {/* Modal */}

      {editUser && (
        <div className="fixed inset-0 bg-opacity-40 backdrop-blur-sm flex justify-center items-center">
          <form
            onSubmit={handleUpdate}
            className="bg-white p-6 rounded-xl shadow-lg w-96"
          >
            <h2 className="text-xl font-bold mb-4">Edit User</h2>
            <input
              type="text"
              value={editUser.name}
              onChange={(e) =>
                setEditUser({ ...editUser, name: e.target.value })
              }
              className="w-full border px-3 py-2 mb-3 rounded"
            />
            <input
              type="email"
              value={editUser.email}
              onChange={(e) =>
                setEditUser({ ...editUser, email: e.target.value })
              }
              className="w-full border px-3 py-2 mb-3 rounded"
            />

            <div className="flex justify-end space-x-2">
              <button
                type="button"
                onClick={() => setEditUser(null)}
                className="bg-gray-400 px-4 py-2 rounded-lg text-white"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="bg-blue-600 px-4 py-2 rounded-lg text-white"
              >
                Save
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};

export default AllUsers;
