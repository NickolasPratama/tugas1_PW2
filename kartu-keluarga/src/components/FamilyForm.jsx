import { useState } from "react";


export default function FamilyForm({ onSubmit, initial }) {
const [form, setForm] = useState(
initial || {
nama: "",
nik: "",
jk: "",
tempatLahir: "",
tanggalLahir: "",
statusKeluarga: "",
}
);


const [error, setError] = useState("");


const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });


const validate = () => {
if (!form.nama.trim()) return "Nama wajib diisi";
if (!form.nik.trim() || form.nik.length !== 16) return "NIK harus 16 digit";
if (!form.jk.trim()) return "Jenis kelamin wajib diisi";
if (!form.tanggalLahir.trim()) return "Tanggal lahir wajib diisi";
return "";
};


return (
<form
className="p-4 border rounded-2xl shadow space-y-2"
onSubmit={(e) => {
e.preventDefault();
const msg = validate();
if (msg) {
setError(msg);
return;
}
setError("");
onSubmit(form);
}}
>
<h3 className="font-semibold">{initial ? "Edit" : "Tambah"} Anggota</h3>


{error && <p className="text-red-600 text-sm">{error}</p>}


<input className="border p-2 w-full" name="nama" placeholder="Nama" value={form.nama} onChange={change} />
<input className="border p-2 w-full" name="nik" placeholder="NIK (16 digit)" value={form.nik} onChange={change} />
<input className="border p-2 w-full" name="jk" placeholder="Jenis Kelamin (L/P)" value={form.jk} onChange={change} />
<input className="border p-2 w-full" name="tempatLahir" placeholder="Tempat Lahir" value={form.tempatLahir} onChange={change} />
<input className="border p-2 w-full" type="date" name="tanggalLahir" value={form.tanggalLahir} onChange={change} />
<input className="border p-2 w-full" name="statusKeluarga" placeholder="Status Dalam Keluarga" value={form.statusKeluarga} onChange={change} />


<button className="p-2 border rounded-xl" type="submit">Simpan</button>
</form>
);
}