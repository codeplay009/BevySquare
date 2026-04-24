"use client";

import { useEffect, useState } from "react";
import { getUsers } from "@/lib/api";
import { useRouter } from "next/navigation";

export default function UsersPage() {
  const [users, setUsers] = useState([]);
  const router = useRouter();

  useEffect(() => {
    getUsers().then((res) => setUsers(res.data));
  }, []);

  return (
    <div className="p-6 space-y-4">
      <h1 className="text-2xl font-bold">Users</h1>

      {users.map((user: any) => (
        <div
          key={user.id}
          className="bg-white p-4 rounded-lg shadow flex justify-between"
        >
          <div>
            <p className="font-semibold text-gray-600">{user.name}</p>
            <p className="text-gray-500">{user.email}</p>
          </div>

          <button
            onClick={() => router.push(`/users/${user.id}`)}
            className="bg-blue-500 text-white px-3 py-1 rounded"
          >
            View
          </button>
        </div>
      ))}
    </div>
  );
}
