// Placeholder route guard. Sengaja tidak melakukan otorisasi apa pun.
// Backend RLS/RPC tetap menjadi otoritas; guard hanya untuk UX saat integrasi.
export default function RequireAuth({ children }) {
  // TODO(contract): sambungkan dengan session Supabase dan redirect target final.
  return children
}
