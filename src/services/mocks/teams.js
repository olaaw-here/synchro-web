export const teams = Array.from({ length: 6 }, (_, index) => ({
  id: index + 1,
  leader: 'Abygail Evangeline W.',
  campus: 'UPN “Veteran” Jawa Timur',
  slots: index % 2 ? '2/4 terisi' : '2/5 terisi',
  competition: index % 2 ? 'Hackathon Nusantara 2027' : 'Hackathon Code the Future',
  team: 'Tim Haven Sentinel',
  roles:
    index % 3 === 0
      ? ['UI/UX Designer', 'Backend Engineer']
      : index % 3 === 1
        ? ['Frontend Engineer', 'UI/UX Designer']
        : ['Backend Engineer', 'Frontend Engineer'],
  deadline: 'Batas daftar 18 Nov',
}))
