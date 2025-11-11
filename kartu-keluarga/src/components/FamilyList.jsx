export default function FamilyList({ anggota, onEdit, onDelete }) {
return (
<div className="p-4 border rounded-2xl shadow overflow-auto">
<h3 className="font-semibold mb-2">Daftar Anggota Keluarga</h3>
<table className="w-full border">
<thead>
<tr className="bg-gray-200">
<th className="p-2 border">Nama</th>
<th className="p-2 border">NIK</th>
<th className="p-2 border">Jenis Kelamin</th>
<th className="p-2 border">Tempat Lahir</th>
<th className="p-2 border">Tanggal Lahir</th>
<th className="p-2 border">Status</th>
<th className="p-2 border">Aksi</th>
</tr>
</thead>
<tbody>
{anggota.map((m) => (
<tr key={m.id}>
<td className="p-2 border">{m.nama}</td>
<td className="p-2 border">{m.nik}</td>
<td className="p-2 border">{m.jk}</td>
<td className="p-2 border">{m.tempatLahir}</td>
<td className="p-2 border">{m.tanggalLahir}</td>
<td className="p-2 border">{m.statusKeluarga}</td>
<td className="p-2 border space-x-2">
<button onClick={() => onEdit(m)} className="underline">Edit</button>
<button onClick={() => onDelete(m.id)} className="underline">Hapus</button>
</td>
</tr>
))}
</tbody>
</table>
</div>
);
}