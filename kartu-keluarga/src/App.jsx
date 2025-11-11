import { useState, useEffect } from "react";
import KKHeader from "./components/KKHeader";
import FamilyList from "./components/FamilyList";
import FamilyForm from "./components/FamilyForm";
import dataJson from "./data/kk.json";

export default function App() {
  const [data, setData] = useState(() => {
    const saved = localStorage.getItem("kk-data");
    return saved ? JSON.parse(saved) : dataJson;
  });

  const [editing, setEditing] = useState(null);

  useEffect(() => {
    localStorage.setItem("kk-data", JSON.stringify(data));
  }, [data]);

  const addMember = (member) => {
    setData({
      ...data,
      anggota: [...data.anggota, { ...member, id: Date.now() }],
    });
  };

  const updateMember = (member) => {
    setData({
      ...data,
      anggota: data.anggota.map((m) => (m.id === member.id ? member : m)),
    });
  };

  const deleteMember = (id) => {
    setData({
      ...data,
      anggota: data.anggota.filter((m) => m.id !== id),
    });
  };

  return (
    <div className="p-4 space-y-4">
      <KKHeader header={data} />
      <FamilyList
        anggota={data.anggota}
        onEdit={setEditing}
        onDelete={deleteMember}
      />
      <FamilyForm
        key={editing ? editing.id : "new"}
        initial={editing}
        onSubmit={(member) => {
          editing ? updateMember(member) : addMember(member);
          setEditing(null);
        }}
      />
    </div>
  );
}
