"use client";

import { db } from "../../../lib/firebase";
import { doc, setDoc, onSnapshot } from "firebase/firestore";
import Grid from "../../../components/Grid";
import Presence from "../../../components/Presence";
import { parseFormula } from "../../../lib/formula";
import { useEffect, useState } from "react";

type CellData = {
  [key: string]: string;
};

export default function Sheet({ params }: { params: { id: string } }) {
  const { id } = params;

  const [cells, setCells] = useState<CellData>({});
  const [status, setStatus] = useState("Saved");
  const [users, setUsers] = useState<string[]>([]);

  useEffect(() => {
    const ref = doc(db, "docs", id);

    const unsub = onSnapshot(ref, (snapshot) => {
      if (snapshot.exists()) {
        const data = snapshot.data();
        setCells(data.cells || {});
        setUsers(data.users || []);
      }
    });

    return () => unsub();
  }, [id]);

  const updateCell = async (cellId: string, value: string) => {
    const newCells = { ...cells, [cellId]: value };

    setCells(newCells);
    setStatus("Saving...");

    const ref = doc(db, "docs", id);

    await setDoc(
      ref,
      {
        cells: newCells,
      },
      { merge: true }
    );

    setStatus("Saved");
  };

  const computedCells: CellData = {};

  Object.keys(cells).forEach((key) => {
    computedCells[key] = parseFormula(cells[key], cells);
  });

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">
        Spreadsheet
      </h1>

      <p className="mb-4 text-gray-500">{status}</p>

      <Presence users={users} />

      <Grid
        cells={computedCells}
        updateCell={updateCell}
      />
    </div>
  );
}