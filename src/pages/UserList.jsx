

import React, { useEffect, useState } from "react";
import API from "../services/api";

function UserList() {
    const [users, setUsers] = useState([]);
    const [search, setSearch] = useState("");
    const [editingId, setEditingId] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const emptyForm = {
        name: "",
        email: "",
        password: "",
        role: "student",
        status: "active"
    };

    const [form, setForm] = useState(emptyForm);

    const fetchUsers = async () => {
        try {
            setLoading(true);
            const res = await API.get("/users");
            setUsers(res.data.users);
        } catch (err) {
            setError(err.response?.data?.message || "Unable to load users");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchUsers();
    }, []);

    const handleChange = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");

        try {
            if (editingId) {
                await API.put(`/users/${editingId}`, form);
                alert("User updated successfully");
            } else {
                await API.post("/users", form);
                alert("User created successfully");
            }

            setForm(emptyForm);
            setEditingId(null);
            fetchUsers();

        } catch (err) {
            setError(err.response?.data?.message || "Operation failed");
        }
    };

    const handleEdit = async (user) => {
        setEditingId(user.id);

        setForm({
            name: user.name,
            email: user.email,
            password: "",
            role: user.role,
            status: user.status
        });

        window.scrollTo({ top: 0, behavior: "smooth" });
    };

    const handleDelete = async (id) => {
        if (!window.confirm("Are you sure you want to delete this user?")) {
            return;
        }

        try {
            await API.delete(`/users/${id}`);
            alert("User deleted successfully");
            fetchUsers();
        } catch (err) {
            alert(err.response?.data?.message || "Delete failed");
        }
    };

    const filteredUsers = users.filter((user) =>
        `${user.name} ${user.email} ${user.role}`
            .toLowerCase()
            .includes(search.toLowerCase())
    );

    return (
        <div className="container-fluid p-4">

            <h2 className="mb-4">User Management</h2>

            {error && (
                <div className="alert alert-danger">{error}</div>
            )}

            {/* CREATE / EDIT USER */}

            <div className="card shadow-sm mb-4">
                <div className="card-header bg-primary text-white">
                    {editingId ? "Edit User" : "Add New User"}
                </div>

                <div className="card-body">
                    <form onSubmit={handleSubmit}>
                        <div className="row">

                            <div className="col-md-6 mb-3">
                                <label className="form-label">Full Name</label>
                                <input type="text" name="name" className="form-control"
                                    value={form.name} onChange={handleChange} required />
                            </div>

                            <div className="col-md-6 mb-3">
                                <label className="form-label">Email</label>
                                <input type="email" name="email" className="form-control"
                                    value={form.email} onChange={handleChange} required />
                            </div>

                            <div className="col-md-6 mb-3">
                                <label className="form-label">
                                    Password {editingId && "(Leave blank to keep current)"}
                                </label>
                                <input type="password" name="password" className="form-control"
                                    value={form.password} onChange={handleChange} required={!editingId}
                                    minLength={8} />
                            </div>

                            <div className="col-md-3 mb-3">
                                <label className="form-label">Role</label>
                                <select name="role" className="form-select"
                                    value={form.role} onChange={handleChange} >
                                    <option value="admin">Admin</option>
                                    <option value="teacher">Teacher</option>
                                    <option value="student">Student</option>
                                    <option value="parent">Parent</option>
                                </select>
                            </div>

                            <div className="col-md-3 mb-3">
                                <label className="form-label">Status</label>
                                <select name="status" className="form-select" value={form.status}
                                    onChange={handleChange} >
                                    <option value="active">Active</option>
                                    <option value="inactive">Inactive</option>
                                </select>
                            </div>

                        </div>

                        <button
                            type="submit"
                            className="btn btn-success me-2"
                        >
                            {editingId ? "Update User" : "Save User"}
                        </button>

                        {editingId && (
                            <button type="button" className="btn btn-secondary"
                                onClick={() => {
                                    setEditingId(null);
                                    setForm(emptyForm);
                                    setError("");
                                }}
                            >
                                Cancel
                            </button>
                        )}
                    </form>
                </div>
            </div>

            {/* SEARCH USERS */}

            <div className="card shadow-sm">
                <div className="card-header d-flex justify-content-between align-items-center">
                    <h5 className="mb-0">All Users</h5>

                    <input type="text" className="form-control" style={{ maxWidth: "300px" }}
                        placeholder="Search name, email or role..." value={search}
                        onChange={(e) => setSearch(e.target.value)}
                    />
                </div>

                <div className="card-body table-responsive">

                    {loading ? (
                        <p>Loading users...</p>
                    ) : (
                        <table className="table table-bordered table-hover align-middle">
                            <thead className="table-dark">
                                <tr>
                                    <th>ID</th>
                                    <th>Name</th>
                                    <th>Email</th>
                                    <th>Role</th>
                                    <th>Status</th>
                                    <th>Actions</th>
                                </tr>
                            </thead>

                            <tbody>
                                {filteredUsers.length > 0 ? (
                                    filteredUsers.map((user) => (
                                        <tr key={user.id}>
                                            <td>{user.id}</td>
                                            <td>{user.name}</td>
                                            <td>{user.email}</td>
                                            <td>
                                                <span className="badge bg-info text-dark">
                                                    {user.role}
                                                </span>
                                            </td>
                                            <td>
                                                <span className={`badge ${
                                                    user.status === "active"
                                                        ? "bg-success"
                                                        : "bg-secondary"
                                                }`}>
                                                    {user.status}
                                                </span>
                                            </td>
                                            <td>
                                                <button
                                                    className="btn btn-sm btn-primary me-2"
                                                    onClick={() => handleEdit(user)}
                                                >
                                                    Edit
                                                </button>

                                                <button
                                                    className="btn btn-sm btn-danger"
                                                    onClick={() => handleDelete(user.id)}
                                                >
                                                    Delete
                                                </button>
                                            </td>
                                        </tr>
                                    ))
                                ) : (
                                    <tr>
                                        <td colSpan="6" className="text-center">
                                            No users found
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    )}

                </div>
            </div>

        </div>
    );
}

export default UserList;