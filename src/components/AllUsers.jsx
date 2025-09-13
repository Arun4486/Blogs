import React, { useEffect, useState } from "react";
import Navbar from "./Navbar";
import { toast } from "react-hot-toast";

const AllUsers = () => {
  const [users, setUsers] = useState([]);
  const [editUser, setEditUser] = useState(null);

  const getAllUser = async (e) => {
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
                <h3 className="text-xl font-semibold text-gray-800">{user.name}</h3>
                <p className="text-gray-600">{user.email}</p>
                </div>
                <div className="flex space-x-2">
                <button className="bg-blue-400 text-white px-4 py-1 rounded-full cursor-pointer hover:bg-blue-500 transition">Edit</button>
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
          <p className="text-center text-gray-500 col-span-full">User Not Found</p>
        )}
      </div>
    </div>
  );
};

export default AllUsers;
