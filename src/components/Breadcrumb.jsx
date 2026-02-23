function Breadcrumb({ selectedProvince, selectedRegency, selectedDistrict }) {
  return (
    <nav className="breadcrumb px-6 py-3 border-b border-gray-200 bg-white">
      <ol className="flex items-center gap-1 text-sm text-gray-500">
        {/* Indonesia selalu tampil */}
        <li className="font-medium text-gray-700">Indonesia</li>

        {/* Tampil jika provinsi sudah dipilih */}
        {selectedProvince && (
          <>
            <li className="text-gray-300">›</li>
            <li
              className={
                !selectedRegency
                  ? "font-semibold text-blue-600"
                  : "text-gray-500"
              }
            >
              {selectedProvince.name}
            </li>
          </>
        )}

        {/* Tampil jika kota/kabupaten sudah dipilih */}
        {selectedRegency && (
          <>
            <li className="text-gray-300">›</li>
            <li
              className={
                !selectedDistrict
                  ? "font-semibold text-blue-600"
                  : "text-gray-500"
              }
            >
              {selectedRegency.name}
            </li>
          </>
        )}

        {/* Tampil jika kecamatan sudah dipilih */}
        {selectedDistrict && (
          <>
            <li className="text-gray-300">›</li>
            <li className="font-semibold text-blue-600">
              {selectedDistrict.name}
            </li>
          </>
        )}
      </ol>
    </nav>
  );
}

export default Breadcrumb;
