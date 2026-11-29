import { emptyPanel } from '@/lib/layout-classes';
// Các mảnh giao diện nhỏ dùng lại ở nhiều trang (style component trong app/tailwind.css).
export const Badge = ({ kind = '', children }) => <span className={('badge ' + kind).trim()}>{children}</span>;

export function Empty({ title, sub }) {
  return (
    <div className={emptyPanel} role="status">
      <strong style={{ fontSize: 16 }}>{title}</strong>
      {sub ? <span className="muted small">{sub}</span> : null}
    </div>
  );
}

// Thông báo tại chỗ, không tự ẩn. msg = { text, kind } hoặc null
export function Notice({ msg, ...rest }) {
  if (!msg) return null;
  return <p className={'msg ' + (msg.kind || 'err')} role={msg.kind === 'info' ? 'status' : 'alert'} {...rest}>{msg.text}</p>;
}

// Ảnh quán: data URL (tải từ máy), đường dẫn nội bộ (/demo/...) hoặc https. Không nhận kiểu khác (vd javascript:).
const PHOTO_OK = /^(data:image\/(jpeg|png|webp);base64,|\/(?!\/)|https:\/\/)/;
export function ShopPhotos({ shop }) {
  const list = ((shop && shop.photos) || []).filter((p) => p && PHOTO_OK.test(p.url || ''))
    .sort((a, b) => (a.sort_order || 0) - (b.sort_order || 0));
  if (!list.length) return null;
  return (
    <div className="tw-m-0 tw-mt-3 tw-grid tw-grid-cols-[repeat(auto-fill,minmax(min(100%,200px),260px))] tw-gap-3" role="group" aria-label="Ảnh nơi làm việc">
      {list.map((p, i) => (
        <figure className="tw-m-0" key={i}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className="tw-block tw-aspect-[4/3] tw-w-full tw-rounded tw-bg-surface-2 tw-object-cover" src={p.url} alt={p.caption || ('Ảnh nơi làm việc của ' + (shop.name || 'cửa hàng'))} loading="lazy" decoding="async" />
          {p.caption ? <figcaption className="tw-mt-1.5 tw-text-[13px] tw-text-ink-3">{p.caption}</figcaption> : null}
        </figure>
      ))}
    </div>
  );
}
