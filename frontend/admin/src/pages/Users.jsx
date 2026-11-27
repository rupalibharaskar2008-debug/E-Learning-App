import { useEffect, useState } from "react";

function Users() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  // Add User form
  const [showForm, setShowForm] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [adding, setAdding] = useState(false);

  // Fetch users
  const fetchUsers = async () => {
    try {
      setLoading(true);

      const response = await fetch("http://localhost:3000/api/users");

      if (!response.ok) {
        throw new Error("Failed to fetch users");
      }

      const data = await response.json();
      setUsers(data);
    } catch (error) {
      console.error("Error fetching users:", error);
      setError("Unable to load users");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  // ADD USER
  const handleAddUser = async (e) => {
    e.preventDefault();

    setMessage("");
    setError("");

    if (!name || !email || !password) {
      setError("Please fill all fields");
      return;
    }

    try {
      setAdding(true);

      const response = await fetch(
        "http://localhost:3000/api/users",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            name,
            email,
            password,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to add user");
      }

      setMessage("User added successfully!");

      setName("");
      setEmail("");
      setPassword("");

      setShowForm(false);

      // Refresh users
      fetchUsers();
    } catch (error) {
      console.error("Error adding user:", error);
      setError(error.message);
    } finally {
      setAdding(false);
    }
  };

  // DELETE USER
  const handleDeleteUser = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this user?"
    );

    if (!confirmDelete) return;

    try {
      const response = await fetch(
        `http://localhost:3000/api/users/${id}`,
        {
          method: "DELETE",
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to delete user");
      }

      setMessage("User deleted successfully!");

      // Refresh users
      fetchUsers();
    } catch (error) {
      console.error("Error deleting user:", error);
      setError(error.message);
    }
  };

  return (
    <div className="min-h-full">

      {/* HEADER */}
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">

        <div>
          <h1 className="text-3xl font-bold text-gray-800">
            Users
          </h1>

          <p className="mt-2 text-gray-600">
            Manage all registered users.
          </p>
        </div>

        <div className="flex gap-3">

          {/* REFRESH */}
          <button
            onClick={fetchUsers}
            className="rounded-lg border border-purple-200 bg-white px-4 py-2 font-medium text-purple-600 shadow-sm transition hover:bg-purple-50"
          >
            🔄 Refresh
          </button>

          {/* ADD USER */}
          <button
            onClick={() => {
              setShowForm(!showForm);
              setMessage("");
              setError("");
            }}
            className="rounded-lg bg-gradient-to-r from-purple-600 to-pink-500 px-5 py-2 font-semibold text-white shadow-md transition hover:scale-105"
          >
            {showForm ? "✕ Cancel" : "＋ Add User"}
          </button>

        </div>
      </div>

      {/* SUCCESS MESSAGE */}
      {message && (
        <div className="mt-5 rounded-lg border border-green-200 bg-green-50 px-4 py-3 text-green-700">
          ✓ {message}
        </div>
      )}

      {/* ERROR MESSAGE */}
      {error && (
        <div className="mt-5 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-red-600">
          ⚠ {error}
        </div>
      )}

      {/* ADD USER FORM */}
      {showForm && (
        <div className="mt-6 rounded-xl bg-white p-6 shadow-md">

          <h2 className="mb-5 text-xl font-bold text-gray-800">
            Add New User
          </h2>

          <form
            onSubmit={handleAddUser}
            className="grid grid-cols-1 gap-4 md:grid-cols-3"
          >

            {/* NAME */}
            <div>
              <label className="mb-2 block text-sm font-medium text-gray-700">
                Name
              </label>

              <input
                type="text"
                placeholder="Enter name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none transition focus:border-purple-500 focus:ring-2 focus:ring-purple-200"
              />
            </div>

            {/* EMAIL */}
            <div>
              <label className="mb-2 block text-sm font-medium text-gray-700">
                Email
              </label>

              <input
                type="email"
                placeholder="Enter email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none transition focus:border-purple-500 focus:ring-2 focus:ring-purple-200"
              />
            </div>

            {/* PASSWORD */}
            <div>
              <label className="mb-2 block text-sm font-medium text-gray-700">
                Password
              </label>

              <input
                type="password"
                placeholder="Enter password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none transition focus:border-purple-500 focus:ring-2 focus:ring-purple-200"
              />
            </div>

            <div className="md:col-span-3">
              <button
                type="submit"
                disabled={adding}
                className="rounded-lg bg-gradient-to-r from-purple-600 to-pink-500 px-6 py-3 font-semibold text-white shadow-md transition hover:scale-105 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {adding ? "Adding User..." : "＋ Create User"}
              </button>
            </div>

          </form>
        </div>
      )}

      {/* USERS TABLE */}
      <div className="mt-8 overflow-hidden rounded-xl bg-white shadow-md">

        {loading ? (
          <div className="p-8 text-center text-gray-600">
            <div className="text-3xl">⏳</div>
            <p className="mt-2">Loading users...</p>
          </div>
        ) : users.length === 0 ? (
          <div className="p-10 text-center">
            <div className="text-5xl">👥</div>

            <h3 className="mt-3 text-lg font-semibold text-gray-800">
              No users found
            </h3>

            <p className="mt-1 text-gray-500">
              Add your first user to get started.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">

            <table className="w-full min-w-[700px]">

              {/* TABLE HEADER */}
              <thead className="bg-gradient-to-r from-purple-600 to-pink-500 text-white">
                <tr>
                  <th className="px-6 py-4 text-left font-semibold">
                    #
                  </th>

                  <th className="px-6 py-4 text-left font-semibold">
                    Name
                  </th>

                  <th className="px-6 py-4 text-left font-semibold">
                    Email
                  </th>

                  <th className="px-6 py-4 text-left font-semibold">
                    Created At
                  </th>

                  <th className="px-6 py-4 text-center font-semibold">
                    Action
                  </th>
                </tr>
              </thead>

              {/* TABLE BODY */}
              <tbody>

                {users.map((user, index) => (
                  <tr
                    key={user._id}
                    className="border-b border-gray-100 transition hover:bg-purple-50"
                  >

                    {/* NUMBER */}
                    <td className="px-6 py-4 text-gray-500">
                      {index + 1}
                    </td>

                    {/* NAME */}
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">

                        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-r from-purple-500 to-pink-500 font-bold text-white">
                          {user.name?.charAt(0).toUpperCase()}
                        </div>

                        <span className="font-semibold text-gray-800">
                          {user.name}
                        </span>

                      </div>
                    </td>

                    {/* EMAIL */}
                    <td className="px-6 py-4 text-gray-600">
                      {user.email}
                    </td>

                    {/* CREATED */}
                    <td className="px-6 py-4 text-gray-500">
                      {user.createdAt
                        ? new Date(user.createdAt).toLocaleDateString()
                        : "N/A"}
                    </td>

                    {/* DELETE */}
                    <td className="px-6 py-4 text-center">

                      <button
                        onClick={() => handleDeleteUser(user._id)}
                        className="rounded-lg bg-red-50 px-4 py-2 font-medium text-red-600 transition hover:bg-red-100 hover:text-red-700"
                      >
                        🗑️ Delete
                      </button>

                    </td>

                  </tr>
                ))}

              </tbody>

            </table>

          </div>
        )}

      </div>

    </div>
  );
}

export default Users;