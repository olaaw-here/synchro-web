import { useState, type FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  BackTopBar,
  CreateCompetitionBasicCard,
  CreateCompetitionExtraCard,
  CreateCompetitionRulesCard,
  OrganizationLayout,
} from '@/components';
import { ROUTE_PATHS } from '@/routes/routePaths';

/**
 * Create Competition Page (Figma node 441:2208 — Publikasi Lomba).
 * Mapped to /kompetisi/buat (FE-07) in Synchro Frontend Plan.
 * Backend submission / validation is intentionally left for FE-07 integration.
 */
export function CreateCompetitionPage() {
  const navigate = useNavigate();

  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('');
  const [mode, setMode] = useState<'online' | 'offline'>('online');
  const [eventDate, setEventDate] = useState('');
  const [eventTime, setEventTime] = useState('');
  const [locationOrPlatform, setLocationOrPlatform] = useState('');

  const [minTeamSize, setMinTeamSize] = useState('2');
  const [maxTeamSize, setMaxTeamSize] = useState('4');
  const [feeType, setFeeType] = useState('Gratis');
  const [feeAmount, setFeeAmount] = useState('Rp 75.000 / tim');
  const [selectedRoles, setSelectedRoles] = useState<string[]>(['UI/UX Designer']);
  const [registrationDeadline, setRegistrationDeadline] = useState('08/11/2027');
  const [finalAnnouncementDate, setFinalAnnouncementDate] = useState('09/12/2027');
  const [guidebookUrl, setGuidebookUrl] = useState('https://himasifo.upnjatim.ac.id/iscom2027-g');
  const [registrationUrl, setRegistrationUrl] = useState('https://bit.ly/daftar-iscom-2027');

  const [description, setDescription] = useState('');
  const [posterPreviewUrl, setPosterPreviewUrl] = useState<string | null>(null);

  const handleToggleRole = (role: string) => {
    setSelectedRoles((prev) =>
      prev.includes(role) ? prev.filter((item) => item !== role) : [...prev, role],
    );
  };

  const handlePosterSelect = (file: File | null) => {
    if (!file) {
      setPosterPreviewUrl(null);
      return;
    }
    setPosterPreviewUrl(URL.createObjectURL(file));
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    // TODO(FE-07): Connect to authorized competition creation & domain_expertise service.
  };

  return (
    <OrganizationLayout>
      <BackTopBar backTo={ROUTE_PATHS.ORGANIZATION_COMPETITIONS} backLabel="Kembali" />

      <div className="flex flex-col gap-[4px]">
        <h1 className="font-['Outfit',sans-serif] font-bold text-[36px] leading-[42px] text-[#231e1b]">
          Publikasi <span className="text-[#ff5b0a]">Lomba</span>
        </h1>
        <p className="text-[14px] leading-[20px] text-[#4a433e]">
          Lengkapi informasi lomba dengan detail agar dapat dipublikasikan.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="flex flex-col gap-[20px]">
        <CreateCompetitionBasicCard
          title={title}
          onTitleChange={setTitle}
          category={category}
          onCategoryChange={setCategory}
          mode={mode}
          onModeChange={setMode}
          eventDate={eventDate}
          onEventDateChange={setEventDate}
          eventTime={eventTime}
          onEventTimeChange={setEventTime}
          locationOrPlatform={locationOrPlatform}
          onLocationOrPlatformChange={setLocationOrPlatform}
        />

        <CreateCompetitionRulesCard
          minTeamSize={minTeamSize}
          onMinTeamSizeChange={setMinTeamSize}
          maxTeamSize={maxTeamSize}
          onMaxTeamSizeChange={setMaxTeamSize}
          feeType={feeType}
          onFeeTypeChange={setFeeType}
          feeAmount={feeAmount}
          onFeeAmountChange={setFeeAmount}
          selectedRoles={selectedRoles}
          onToggleRole={handleToggleRole}
          registrationDeadline={registrationDeadline}
          onRegistrationDeadlineChange={setRegistrationDeadline}
          finalAnnouncementDate={finalAnnouncementDate}
          onFinalAnnouncementDateChange={setFinalAnnouncementDate}
          guidebookUrl={guidebookUrl}
          onGuidebookUrlChange={setGuidebookUrl}
          registrationUrl={registrationUrl}
          onRegistrationUrlChange={setRegistrationUrl}
        />

        <CreateCompetitionExtraCard
          description={description}
          onDescriptionChange={setDescription}
          posterPreviewUrl={posterPreviewUrl}
          onPosterSelect={handlePosterSelect}
          onCancelClick={() => navigate(ROUTE_PATHS.ORGANIZATION_COMPETITIONS)}
        />
      </form>
    </OrganizationLayout>
  );
}
