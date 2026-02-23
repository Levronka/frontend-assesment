function Sidebar({
  provinces,
  filteredRegencies,
  filteredDistricts,
  selectedProvinceId,
  selectedRegencyId,
  selectedDistrictId,
  onProvinceChange,
  onRegencyChange,
  onDistrictChange,
  onReset,
}) {
  return (
    <aside className="w-56 bg-white border-r border-gray-200 p-4 flex flex-col gap-4 shrink-0">
      {/* Logo */}
      <div className="flex items-center gap-2 mb-2">
        <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center text-white text-xs font-bold">
          FA
        </div>
        <span className="text-xs font-semibold text-gray-700">
          Frontend Assessment
        </span>
      </div>

      <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">
        Filter Wilayah
      </p>

      {/* Dropdown Provinsi */}
      <div className="flex flex-col gap-1">
        <label className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">
          Provinsi
        </label>
        <select
          name="province"
          value={selectedProvinceId || ""}
          onChange={onProvinceChange}
          className="border border-gray-200 rounded-md px-2 py-1.5 text-sm text-gray-700 bg-white focus:outline-none focus:ring-2 focus:ring-blue-400"
        >
          <option value="">Pilih Provinsi</option>
          {provinces.map((p) => (
            <option key={p.id} value={p.id}>
              {p.name}
            </option>
          ))}
        </select>
      </div>

      {/* Dropdown Kota/Kabupaten */}
      <div className="flex flex-col gap-1">
        <label className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">
          Kota/Kabupaten
        </label>
        <select
          name="regency"
          value={selectedRegencyId || ""}
          onChange={onRegencyChange}
          disabled={!selectedProvinceId}
          className="border border-gray-200 rounded-md px-2 py-1.5 text-sm text-gray-700 bg-white focus:outline-none focus:ring-2 focus:ring-blue-400 disabled:opacity-40 disabled:cursor-not-allowed"
        >
          <option value="">Pilih Kota/Kabupaten</option>
          {filteredRegencies.map((r) => (
            <option key={r.id} value={r.id}>
              {r.name}
            </option>
          ))}
        </select>
      </div>

      {/* Dropdown Kecamatan */}
      <div className="flex flex-col gap-1">
        <label className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">
          Kecamatan
        </label>
        <select
          name="district"
          value={selectedDistrictId || ""}
          onChange={onDistrictChange}
          disabled={!selectedRegencyId}
          className="border border-gray-200 rounded-md px-2 py-1.5 text-sm text-gray-700 bg-white focus:outline-none focus:ring-2 focus:ring-blue-400 disabled:opacity-40 disabled:cursor-not-allowed"
        >
          <option value="">Pilih Kecamatan</option>
          {filteredDistricts.map((d) => (
            <option key={d.id} value={d.id}>
              {d.name}
            </option>
          ))}
        </select>
      </div>

      {/* Tombol Reset */}
      <button
        onClick={onReset}
        className="mt-2 border border-gray-300 rounded-md py-1.5 text-xs font-semibold text-gray-600 hover:bg-gray-100 transition-colors"
      >
        ✕ RESET
      </button>
    </aside>
  );
}

export default Sidebar;
