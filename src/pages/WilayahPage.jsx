import { useLoaderData, useSearchParams } from "react-router-dom";
import Sidebar from "../components/Sidebar";
import Breadcrumb from "../components/Breadcrumb";
import MainContent from "../components/MainContent";

function WilayahPage() {
  // Ambil data dari loader (didefinisikan di router.jsx)
  const { provinces, regencies, districts } = useLoaderData();

  // Baca dan ubah URL search params
  // Contoh URL: /?province=1&regency=3&district=7
  const [searchParams, setSearchParams] = useSearchParams();

  // ── Baca nilai filter dari URL ──────────────────────────────
  const selectedProvinceId = searchParams.get("province")
    ? Number(searchParams.get("province"))
    : null;

  const selectedRegencyId = searchParams.get("regency")
    ? Number(searchParams.get("regency"))
    : null;

  const selectedDistrictId = searchParams.get("district")
    ? Number(searchParams.get("district"))
    : null;

  // ── Lookup nama berdasarkan id ──────────────────────────────
  const selectedProvince =
    provinces.find((p) => p.id === selectedProvinceId) || null;
  const selectedRegency =
    regencies.find((r) => r.id === selectedRegencyId) || null;
  const selectedDistrict =
    districts.find((d) => d.id === selectedDistrictId) || null;

  // ── Filter cascading ────────────────────────────────────────
  const filteredRegencies = selectedProvinceId
    ? regencies.filter((r) => r.province_id === selectedProvinceId)
    : [];

  const filteredDistricts = selectedRegencyId
    ? districts.filter((d) => d.regency_id === selectedRegencyId)
    : [];

  // ── Handlers ────────────────────────────────────────────────

  // Saat pilih Provinsi: reset regency & district
  const handleProvinceChange = (e) => {
    const val = e.target.value;
    val ? setSearchParams({ province: val }) : setSearchParams({});
  };

  // Saat pilih Kota/Kabupaten: pertahankan province, reset district
  const handleRegencyChange = (e) => {
    const val = e.target.value;
    val
      ? setSearchParams({ province: selectedProvinceId, regency: val })
      : setSearchParams({ province: selectedProvinceId });
  };

  // Saat pilih Kecamatan: pertahankan province & regency
  const handleDistrictChange = (e) => {
    const val = e.target.value;
    val
      ? setSearchParams({
          province: selectedProvinceId,
          regency: selectedRegencyId,
          district: val,
        })
      : setSearchParams({
          province: selectedProvinceId,
          regency: selectedRegencyId,
        });
  };

  // Reset semua filter: hapus semua params dari URL
  const handleReset = () => setSearchParams({});

  // ── Render ──────────────────────────────────────────────────
  return (
    <div className="flex h-screen font-sans bg-gray-50">
      <Sidebar
        provinces={provinces}
        filteredRegencies={filteredRegencies}
        filteredDistricts={filteredDistricts}
        selectedProvinceId={selectedProvinceId}
        selectedRegencyId={selectedRegencyId}
        selectedDistrictId={selectedDistrictId}
        onProvinceChange={handleProvinceChange}
        onRegencyChange={handleRegencyChange}
        onDistrictChange={handleDistrictChange}
        onReset={handleReset}
      />

      <div className="flex-1 flex flex-col overflow-hidden">
        <Breadcrumb
          selectedProvince={selectedProvince}
          selectedRegency={selectedRegency}
          selectedDistrict={selectedDistrict}
        />
        <MainContent
          selectedProvince={selectedProvince}
          selectedRegency={selectedRegency}
          selectedDistrict={selectedDistrict}
        />
      </div>
    </div>
  );
}

export default WilayahPage;
