export default function KKHeader({ header }) {
return (
<div className="p-4 border rounded-2xl shadow">
<h2 className="text-xl font-bold">Kartu Keluarga</h2>
<p>Nomor KK: {header.kkNumber}</p>
<p>Kepala Keluarga: {header.kepalaKeluarga}</p>
<p>Alamat: {header.alamat}</p>
<p>RT/RW: {header.rt}/{header.rw}</p>
<p>Kelurahan: {header.kelurahan}</p>
<p>Kecamatan: {header.kecamatan}</p>
<p>Kota/Kabupaten: {header.kota}</p>
<p>Provinsi: {header.provinsi}</p>
</div>
);
}