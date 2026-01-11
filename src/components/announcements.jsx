import React from "react";

export default function Announcements({ items = [] }) {
  // items: [{ title, date, text }]
  return (
    <div className="bg-white shadow-md rounded-lg p-4">
      <h3 className="font-semibold mb-3">Recent Announcements</h3>
      <div className="space-y-3">
        {items.length === 0 ? (
          <div className="text-sm text-gray-500">No announcements right now.</div>
        ) : (
          items.map((it, i) => (
            <div key={i} className="border-l-4 border-amber-400 pl-3">
              <div className="flex items-baseline justify-between">
                <h4 className="font-medium">{it.title}</h4>
                <span className="text-xs text-gray-500">{it.date}</span>
              </div>
              <p className="text-sm text-gray-600 mt-1">{it.text}</p>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
