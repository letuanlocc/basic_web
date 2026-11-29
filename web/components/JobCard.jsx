'use client';
// Thẻ việc. Thứ tự thông tin cố định: ai tuyển → hình thức → lương, thời gian, địa điểm → mô tả ngắn → hành động.
// Trang chi tiết xem công khai được nên khách cũng mở thẳng link.
import { cardDescription, cardLayout, cardHeader, factGrid } from '@/lib/layout-classes';
import Link from 'next/link';
import { formatSalary, nameInitial, whenText } from '@/lib/format';
import { Badge } from './ui';

export default function JobCard({ p, preview }) {
  const link = preview
    ? <span className="btn tw-mt-auto" aria-hidden="true">Xem chi tiết</span>
    : <Link className="btn tw-mt-auto" href={'/jobs/' + encodeURIComponent(p.id)}>Xem chi tiết</Link>;
  return (
    <article className={cardLayout}>
      <div className={cardHeader}>
        <span className="initial" aria-hidden="true">{nameInitial(p.shop_name)}</span>
        <div className="grow"><h3>{p.title}</h3><p>{p.shop_name}</p></div>
        <Badge kind={p.mode === 'online' ? '' : 'ok'}>{p.mode === 'online' ? 'Online' : 'Offline'}</Badge>
      </div>
      <dl className={factGrid}>
        <dt>Lương</dt><dd className="b">{formatSalary(p)}</dd>
        <dt>Thời gian</dt><dd>{whenText(p)}</dd>
        <dt>Địa điểm</dt><dd>{p.mode === 'online' ? 'Làm việc từ xa' : (p.address || '—')}</dd>
      </dl>
      {p.summary ? <p className={cardDescription}>{p.summary}</p> : null}
      {link}
    </article>
  );
}
