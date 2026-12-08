// Placeholder route guard. Tidak ada pengecekan sesi/role di sini.
// TODO(flow): integrasikan pemeriksaan sesi dan role setelah kontrak backend/RLS tersedia.
export default function RouteGuard({ children }) {
  return children
}
