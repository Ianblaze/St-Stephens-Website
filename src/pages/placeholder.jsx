import React from "react";

export default function Placeholder({ title }) {
  return (
    <div className="pt-24 min-h-screen flex items-center justify-center">
      <div className="max-w-3xl text-center px-6">
        <h2 className="text-3xl font-semibold">{title}</h2>
        <p className="mt-4 text-gray-600">Content coming soon — you can edit this page in <code>src/pages</code>.</p>
      </div>
    </div>
  );
}
