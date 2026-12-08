# Adapters

Folder ini disiapkan untuk pemetaan snake_case (kontrak Supabase) ⇄ camelCase (model frontend), sesuai `docs/FRONTEND_VARIABLES.md`.

Belum ada endpoint yang diimplementasikan. Saat integrasi:

- Jangan menaruh `fetch`/Supabase client di komponen.
- Petakan kolom eksplisit, jangan `select *`.
- `cvUrl` hanya lewat `get_student_cv_url`.
- `whatsappLink` hanya lewat `get_team_contact`.
- Tandai kontrak yang belum final dengan `TODO(contract)`.
