import Link from 'next/link';
import { badgeRow, wideContentWrap } from '@/lib/layout-classes';
import Page from '@/components/Page';
import { IconShop, IconUser } from '@/components/Icons';
import JobCard from '@/components/JobCard';

export const metadata = {
  title: 'Giới thiệu chức năng · CaRảnh',
  description: 'Giới thiệu các chức năng của CaRảnh dành cho người tìm việc và chủ quán.',
};

// Thẻ minh họa cho phần giới thiệu, không phải tin tuyển thật.
const sampleJob = {
  title: 'Phục vụ ca tối',
  shop_name: 'Quán cà phê minh họa',
  mode: 'offline',
  salary_unit: 'hour',
  salary_amount: 25000,
  work_days: [0, 2, 4],
  open_hour: 17.5,
  close_hour: 22,
  address: 'Hải Châu, Đà Nẵng',
  summary: 'Đón khách, ghi món và dọn bàn. Không cần kinh nghiệm, được hướng dẫn ngày đầu.',
};

const roleCard = 'tw-flex tw-flex-col tw-gap-4 tw-rounded-lg tw-p-7';
const roleIcon = 'tw-flex tw-size-12 tw-shrink-0 tw-items-center tw-justify-center tw-rounded-full tw-bg-primary tw-text-white';
const roleList = 'tw-m-0 tw-flex tw-flex-col tw-gap-2 tw-pl-5 tw-leading-normal';
const stepNumber = 'tw-flex tw-size-[52px] tw-items-center tw-justify-center tw-rounded-full tw-text-[20px] tw-font-bold';

const steps = [
  ['1', false, 'Đăng ký', 'Tạo tài khoản, chọn vai trò người tìm việc hoặc nhà tuyển dụng'],
  ['2', false, 'Hoàn thiện hồ sơ', 'Nhập thông tin cá nhân hoặc thông tin cửa hàng, có thể bỏ qua'],
  ['3', true, 'Tìm và ứng tuyển', 'Lọc việc Online / Offline, xem chi tiết rồi ứng tuyển hoặc lưu lại'],
  ['4', false, 'Duyệt và xếp lịch', 'Nhà tuyển dụng duyệt hồ sơ, hai bên cùng xem lịch làm theo ca'],
];

export default function OverviewPage() {
  return (
    <Page layout="overview" wide>
      <main>
        <section className="tw-mx-auto tw-grid tw-max-w-[1200px] tw-grid-cols-[repeat(auto-fit,minmax(min(100%,420px),1fr))] tw-items-center tw-gap-12 tw-px-6 tw-pb-12 tw-pt-16">
          <div className="tw-flex tw-flex-col tw-gap-[22px]">
            <span className="badge warn b tw-self-start tw-py-1.5 tw-px-3.5 tw-rounded-full tw-text-[14px]">Nền tảng việc làm part-time</span>
            <h1 className="tw-m-0 tw-text-[clamp(36px,5vw,60px)] tw-font-bold tw-leading-[1.1] tw-tracking-[-.02em]">Việc part-time <em className="tw-not-italic tw-text-primary">đúng giờ rảnh</em>, đúng nơi bạn muốn</h1>
            <p className="tw-m-0 tw-max-w-[560px] tw-text-[18px] tw-leading-[1.6] tw-text-ink-2">Kết nối người tìm việc và nhà tuyển dụng, làm Online hoặc Offline, có lịch làm rõ ràng cho cả hai bên.</p>
            <div className="row"><Link className="btn btn-primary btn-lg" href="/register">Tôi đang tìm việc</Link><Link className="btn btn-lg tw-font-bold" href="/register">Tôi cần tuyển người</Link></div>
            <div className={`${badgeRow} tw-gap-2`}><span className="badge ok b tw-py-1.5 tw-px-3 tw-text-[14px] tw-rounded">Tìm kiếm bằng AI</span><span className="badge ok b tw-py-1.5 tw-px-3 tw-text-[14px] tw-rounded">Lọc Online / Offline</span><span className="badge ok b tw-py-1.5 tw-px-3 tw-text-[14px] tw-rounded">Đăng ký lịch theo ca</span></div>
          </div>
          <div className="tw-flex tw-flex-col tw-gap-2.5 tw-justify-self-center tw-w-full tw-max-w-[420px]">
            <span className="tiny tw-font-bold tw-tracking-[.08em] tw-text-ink-3">THẺ VIỆC LÀM MẪU</span>
            <JobCard p={sampleJob} preview />
          </div>
        </section>

        <section className={`${wideContentWrap} tw-flex tw-flex-col tw-gap-6 tw-pb-10 tw-pt-6`}>
          <h2 className="tw-m-0 tw-text-[30px] tw-font-bold">Hai vai trò, một nền tảng</h2>
          <div className="tw-grid tw-grid-cols-[repeat(auto-fit,minmax(min(100%,420px),1fr))] tw-gap-6">
            <div className={`${roleCard} tw-bg-surface-2`}><div className="row tw-flex-nowrap tw-gap-3.5"><span className={roleIcon}><IconUser size={24} /></span><div><h3 className="tw-m-0 tw-text-[20px]">Người tìm việc</h3><p className="tw-mt-0.5 tw-mx-0 tw-mb-0 tw-text-primary-dark tw-text-[14px] tw-font-semibold">Tìm ca làm hợp thời gian rảnh</p></div></div>
              <ul className={roleList}><li>Lập hồ sơ: điểm mạnh, kinh nghiệm, giờ mong muốn</li><li>Nhận gợi ý việc làm và tìm bằng câu tự nhiên</li><li>Ứng tuyển, lưu việc, theo dõi trạng thái</li><li>Đăng ký lịch làm theo từng ca</li></ul></div>
            <div className={`${roleCard} tw-bg-primary-soft`}><div className="row tw-flex-nowrap tw-gap-3.5"><span className={roleIcon}><IconShop size={24} /></span><div><h3 className="tw-m-0 tw-text-[20px]">Nhà tuyển dụng</h3><p className="tw-mt-0.5 tw-mx-0 tw-mb-0 tw-text-primary-dark tw-text-[14px] tw-font-semibold">Tìm nhân viên part-time đúng ca</p></div></div>
              <ul className={roleList}><li>Đăng tin: yêu cầu, mức lương hoặc &quot;Thỏa thuận&quot;</li><li>Xem danh sách ứng viên tiềm năng</li><li>Duyệt hoặc từ chối hồ sơ ứng tuyển</li><li>Xem lịch làm của nhiều nhân viên cùng lúc</li></ul></div>
          </div>
        </section>

        <section className={`${wideContentWrap} tw-flex tw-flex-col tw-gap-7 tw-pb-14 tw-pt-6`}>
          <h2 className="tw-m-0 tw-text-[30px] tw-font-bold">Hành trình 4 bước</h2>
          <ol className="tw-m-0 tw-grid tw-list-none tw-grid-cols-[repeat(auto-fit,minmax(min(100%,220px),1fr))] tw-gap-6 tw-p-0">
            {steps.map(([n, off, title, sub]) => (
              <li key={n} className="tw-flex tw-flex-col tw-items-center tw-gap-2.5 tw-text-center"><span className={`${stepNumber} ${off ? "tw-border tw-border-solid tw-border-line-2 tw-bg-white tw-text-ink" : "tw-bg-primary tw-text-white"}`}>{n}</span><strong className="tw-text-[18px]">{title}</strong><span className="muted small tw-leading-normal">{sub}</span></li>
            ))}
          </ol>
        </section>

        <section className={`${wideContentWrap} tw-pb-14`}>
          <div className="tw-flex tw-flex-wrap tw-items-center tw-gap-7 tw-rounded-lg tw-bg-primary tw-px-7 tw-py-6 tw-text-white">
            <strong className="tw-text-primary-line tw-text-[13px] tw-tracking-[.08em] tw-leading-[1.4]">BA HỆ THỐNG<br />KẾT NỐI</strong>
            <div className="tw-flex-[1_1_200px] tw-flex tw-flex-col tw-gap-0.5"><strong>Giao diện web</strong><span className="tw-text-primary-line tw-text-[14px]">Next.js · React · Responsive</span></div>
            <div className="tw-flex-[1_1_200px] tw-flex tw-flex-col tw-gap-0.5"><strong>Máy chủ và dữ liệu</strong><span className="tw-text-primary-line tw-text-[14px]">Node.js · Supabase</span></div>
            <div className="tw-flex-[1_1_200px] tw-flex tw-flex-col tw-gap-0.5"><strong>Tìm kiếm AI</strong><span className="tw-text-primary-line tw-text-[14px]">Câu tự nhiên → bộ lọc</span></div>
          </div>
        </section>
      </main>
    </Page>
  );
}
