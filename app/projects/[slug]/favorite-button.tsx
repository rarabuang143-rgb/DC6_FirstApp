"use client";

import { useState } from "react";

export default function FavoriteButton() {
  const [isFavorited, setIsFavorited] = useState(false);

  return (
    <button
      type="button"
      onClick={() => setIsFavorited((current) => !current)}
      className="mt-4 rounded-md border border-gray-400 px-4 py-2 text-sm hover:bg-gray-100"
    >
      {isFavorited ? "Favorited" : "Add to favorites"}
    </button>
  );
}
