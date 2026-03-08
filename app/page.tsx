"use client";

import { useRouter } from "next/navigation";
import { v4 as uuidv4 } from "uuid";

export default function Home() {
  const router = useRouter();

  const createDoc = () => {
    const id = uuidv4();
    router.push(`/doc/${id}`);
  };

  return (
    <div className="h-screen flex flex-col items-center justify-center">
      <h1 className="text-4xl font-bold mb-6">
        Trademarkia Sheets
      </h1>

      <button
        onClick={createDoc}
        className="bg-blue-500 text-white px-6 py-3 rounded"
      >
        Create Document
      </button>
    </div>
  );
}