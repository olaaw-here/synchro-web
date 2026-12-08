import { Link } from 'react-router-dom';
import { OrganizationLayout } from '@/components';
import { ROUTE_PATHS } from '@/routes/routePaths';

export interface BlueprintRoutePlaceholderProps {
  title: string;
  routePath: string;
  feIssue: string;
}

/**
 * Placeholder shell for routes defined in Synchro Frontend Plan (FE-03 through FE-12).
 * Prevents invented user flows or business logic before each feature issue is implemented.
 */
export function BlueprintRoutePlaceholder({
  title,
  routePath,
  feIssue,
}: BlueprintRoutePlaceholderProps) {
  return (
    <OrganizationLayout>
      <div className="bg-white border border-[#e6e0db] rounded-[24px] p-[32px] flex flex-col gap-[12px]">
        <span className="inline-flex w-fit px-[12px] py-[4px] rounded-full bg-[#fff1cc] text-[#8a5a00] text-[12px] font-medium">
          {feIssue}
        </span>
        <h1 className="font-['Outfit',sans-serif] font-bold text-[28px] text-[#231e1b]">
          {title}
        </h1>
        <p className="text-[14px] text-[#4a433e]">
          Rute <code className="px-1.5 py-0.5 rounded bg-[#f3efec]">{routePath}</code> disiapkan sesuai{' '}
          <em>Synchro Frontend Plan</em>.
        </p>
        <div className="pt-[8px]">
          <Link
            to={ROUTE_PATHS.DASHBOARD}
            className="inline-flex items-center px-[20px] py-[10px] rounded-full bg-[#ff5b0a] text-white text-[14px] font-medium hover:bg-[#e85106] transition-colors"
          >
            Kembali ke Dasbor
          </Link>
        </div>
      </div>
    </OrganizationLayout>
  );
}
