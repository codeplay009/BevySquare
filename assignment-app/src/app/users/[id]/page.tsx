"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { getUserById, updateUser, deleteUser } from "@/lib/api";

export default function UserDetailPage() {
  const { id } = useParams();
  const router = useRouter();

  const [user, setUser] = useState<any>(null);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
  });

  // 🔹 Fetch Single User
  useEffect(() => {
    const fetchUser = async () => {
      const res = await getUserById(id as string);
      setUser(res.data);
    };
    fetchUser();
  }, [id]);

  // 🔹 Handle input change
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  // 🔹 Open update form (pre-fill data)
  const handleOpenForm = () => {
    if (!user) return; // ✅ guard : due to auto null assigment to user

    setForm({
      name: user.name,
      email: user.email,
    });
    setShowForm(true);
  };

  // 🔹 Submit Update
  const handleUpdate = async () => {
    // ✅ Optimistic update
    const updatedUser = { ...user, ...form };
    setUser(updatedUser);
    setShowForm(false);

    await updateUser(id as string, form);
  };

  // 🔹 Delete User
  const handleDelete = async () => {
    // ✅ Optimistic redirect
    router.push("/users");

    await deleteUser(id as string);
  };

  if (!user) return <p className="p-6">Loading...</p>;

  return (
    <div className="p-6 max-w-xl mx-auto space-y-4">
      <h1 className="text-2xl font-bold">User Detail</h1>

      {/* 🔹 Show User Data */}
      <div className="bg-white p-4 rounded shadow">
        <p className="font-semibold text-gray-600">{user.name}</p>
        <p className="text-gray-500">{user.email}</p>
      </div>

      {/* 🔹 Buttons */}
      <div className="flex gap-8">
        <button
          onClick={handleOpenForm}
          className="bg-blue-500 text-white px-6 py-2 rounded"
        >
          Update
        </button>

        <button
          onClick={handleDelete}
          className="bg-red-700 text-white px-6 py-2 rounded"
        >
          Delete
        </button>
      </div>

      {/* 🔹 Update Form (shown only when clicked) */}
      {showForm && (
        <div className="bg-gray-100 p-4 rounded space-y-3">
          <input
            type="text"
            name="name"
            value={form.name}
            onChange={handleChange}
            className="w-full border p-2 rounded"
          />

          <input
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            className="w-full border p-2 rounded"
          />

          <button
            onClick={handleUpdate}
            className="bg-green-500 text-white px-4 py-2 rounded"
          >
            Submit
          </button>
        </div>
      )}
    </div>
  );
}
