import React, { useState } from "react";
import Navbar from "./Navbar";
import toast from "react-hot-toast";

const CreateUser = () => {
    const [users, setUsers] = useState({ name: "", email: "" });

    const handleChange = (e) => {
        setUsers({ ...users, [e.target.name]: [e.target.value] });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        const res = await fetch("http://localhost:5000/users", {
            method: "POST",
            headers: { "Content-Type": "Application/json" },
            body: JSON.stringify(users),
        });
        if (res.ok) {
            toast.success("User Added successfully");
            setUsers({ name: "", email: "" });
        } else {
            toast.error("Failed to Add User");
        }
    };
    return (
        <div className="min-h-screen bg-gray-50">
            <Navbar />
            <h2 className="text-2xl  font-bold mb-4">Create User</h2>
            <form
                onSubmit={handleSubmit}
                className="bg-white shadow-md rounded px-8 pt-6 pb-8 mb-4"
            >
                <div className="mb-4">
                    <label
                        className="block text-gray-700 text-sm font-bold mb-2"
                        htmlFor="name"
                    >
                        Name
                    </label>
                    <input
                        onChange={handleChange}
                        type="text"
                        name="name"
                        value={users.name}
                        className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                        placeholder="Enter your name"
                    />
                </div>
                <div className="mb-4">
                    <label
                        className="block text-gray-700 text-sm font-bold mb-2"
                        htmlFor="email"
                    >
                        Email
                    </label>
                    <input
                        onChange={handleChange}
                        type="email"
                        name="email"
                        value={users.email}
                        className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                        placeholder="Enter your email"
                    />
                </div>
                <button
                    type="submit"
                    className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline"
                >
                    Create
                </button>
            </form>
        </div>
    );
};

export default CreateUser;
