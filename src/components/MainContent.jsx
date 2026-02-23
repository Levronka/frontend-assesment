function MainContent({ selectedProvince, selectedRegency, selectedDistrict }) {
  return (
    <main className="flex-1 overflow-y-auto flex flex-col items-center justify-center gap-8 px-8 py-12 text-center">
      {/* Jika belum pilih apapun */}
      {!selectedProvince && (
        <div className="text-gray-300 text-lg font-light">
          Pilih wilayah untuk memulai
        </div>
      )}

      {/* Tampilkan Provinsi */}
      {selectedProvince && (
        <div className="flex flex-col items-center gap-1">
          <p className="text-xs font-bold tracking-[0.2em] text-gray-400 uppercase">
            Provinsi
          </p>
          <h1 className="text-5xl font-bold text-gray-800">
            {selectedProvince.name}
          </h1>
        </div>
      )}

      {/* Panah + Kota/Kabupaten */}
      {selectedRegency && (
        <>
          <div className="text-gray-300 text-2xl">↓</div>
          <div className="flex flex-col items-center gap-1">
            <p className="text-xs font-bold tracking-[0.2em] text-gray-400 uppercase">
              Kota / Kabupaten
            </p>
            <h2 className="text-4xl font-bold text-gray-800">
              {selectedRegency.name}
            </h2>
          </div>
        </>
      )}

      {/* Panah + Kecamatan */}
      {selectedDistrict && (
        <>
          <div className="text-gray-300 text-2xl">↓</div>
          <div className="flex flex-col items-center gap-1">
            <p className="text-xs font-bold tracking-[0.2em] text-gray-400 uppercase">
              Kecamatan
            </p>
            <h3 className="text-3xl font-bold text-gray-800">
              {selectedDistrict.name}
            </h3>
          </div>
        </>
      )}
    </main>
  );
}

export default MainContent;
