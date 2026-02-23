// router.jsx
// Loader sekarang fetch JSON dari folder public
// Tidak perlu import data manual lagi

import { createBrowserRouter } from "react-router-dom";
import WilayahPage from "./pages/WilayahPage";

// Loader: fetch file JSON statis dari folder public
// React Router jalankan ini SEBELUM WilayahPage render
async function wilayahLoader() {
  const response = await fetch("/data/indonesia_regions.json");
  const data = await response.json();

  // data = { provinces: [...], regencies: [...], districts: [...] }
  return data;
}

const router = createBrowserRouter([
  {
    path: "/",
    element: <WilayahPage />,
    loader: wilayahLoader,
    HydrateFallback: () => <div>Loading...</div>,
  },
]);

export default router;
