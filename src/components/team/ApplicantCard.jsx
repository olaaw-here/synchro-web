const initialStyles = {
  orange: 'bg-[#fff0e6] text-[#d56b43]',
  pink: 'bg-[#f6ebf3] text-[#a57896]',
  green: 'bg-[#e4f5e9] text-[#629c72]',
  coral: 'bg-[#fde5de] text-[#d66b50]',
}

const statusStyles = {
  Menunggu: 'bg-[#fff3d8]',
  Diterima: 'bg-[#eaf7ee]',
  Ditolak: 'bg-[#fdebe8]',
}

export default function ApplicantCard({ applicant, status, onAccept, onReject }) {
  return (
    <article className="grid min-h-[112px] grid-cols-[42px_1fr_210px] gap-[9px] rounded-[12px] border border-[#eee] bg-white p-[10px] max-[1023px]:grid-cols-[42px_1fr]">
      <span className={['grid h-[42px] w-[42px] place-items-center rounded-full text-[8.5px] font-bold', initialStyles[applicant.color] ?? initialStyles.coral].join(' ')}>{applicant.initials}</span>

      <div className="min-w-0">
        <div className="flex items-center gap-[7px]">
          <strong className="text-[9.5px]">{applicant.name}</strong>
          <span className={['flex h-[17px] items-center rounded-full px-[6px] text-[7px] text-[#a77a36]', statusStyles[status] ?? statusStyles.Menunggu].join(' ')}>{status}</span>
        </div>
        <small className="my-[2px] block text-[7.5px] text-[#777]">{applicant.campus} • {applicant.program}</small>
        <p className="my-1 text-[7.5px] leading-3">{applicant.bio}</p>
        <div className="flex gap-[5px]">
          {applicant.skills.map((skill) => <span key={skill} className="grid h-[18px] place-items-center rounded-full bg-[#fff4ec] px-[6px] text-[7px] text-[#777]">{skill}</span>)}
        </div>
      </div>

      <div className="flex flex-col items-end max-[1023px]:col-span-full max-[1023px]:items-start">
        <p className="m-0 text-[7.5px]">Melamar: <strong>{applicant.appliedRole}</strong><b className="ml-[5px] rounded-full bg-[#fff1dc] px-[5px] py-[2px] text-[7px] text-[#b7773a]">{applicant.matchLabel}</b></p>
        <div className="my-[15px] flex gap-[7px]">
          <a href="#" className="text-[7.5px] text-[#ef6b34] underline">Lihat profil</a>
          <a href="#" className="text-[7.5px] text-[#ef6b34] underline">Portofolio</a>
        </div>
        <div className="flex gap-[6px]">
          <button className="h-[27px] rounded-[7px] border border-[#eee] bg-white px-[11px] text-[7.5px] text-[#777]" type="button" onClick={onReject}>Tolak</button>
          <button className="h-[27px] rounded-[7px] border-0 bg-[#ed682d] px-[11px] text-[7.5px] text-white" type="button" onClick={onAccept}>Terima</button>
        </div>
      </div>
    </article>
  )
}
