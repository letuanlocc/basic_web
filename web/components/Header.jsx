'use client';
// Thanh đầu trang + thanh điều hướng dưới (mobile) cho 5 layout: guest | plain | overview | seeker | employer.
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { Auth } from '@/lib/auth';
import { useDialog } from './Dialog';
import { useSearch } from './Search';
import { IconBrief, IconCal, IconHome, IconInfo, IconLogo, IconOut, IconSearch, IconShop, IconUser } from './Icons';

const header = 'cr-header tw-border-0 tw-border-b tw-border-solid tw-border-line tw-bg-white [@media(min-width:900px)]:tw-sticky [@media(min-width:900px)]:tw-top-0 [@media(min-width:900px)]:tw-z-40 [@media(min-width:900px)]:tw-shadow-[0_1px_0_rgba(16,24,40,.02),0_6px_18px_rgba(16,24,40,.04)]';
const bar = 'tw-mx-auto tw-flex tw-max-w-[1160px] tw-flex-wrap tw-items-center tw-gap-x-5 tw-gap-y-3 tw-px-5 tw-py-3';
const wideBar = 'tw-mx-auto tw-flex tw-max-w-[1200px] tw-flex-wrap tw-items-center tw-justify-between tw-gap-x-5 tw-gap-y-3 tw-px-6 tw-py-3.5';
const nav = 'nav tw-flex tw-items-center tw-gap-0.5 [&_.link]:tw-inline-flex [&_.link]:tw-min-h-10 [&_.link]:tw-items-center [&_.link]:tw-gap-1.5 [&_.link]:tw-rounded [&_.link]:tw-border-0 [&_.link]:tw-bg-transparent [&_.link]:tw-px-3 [&_.link]:tw-py-2 [&_.link]:tw-font-medium [&_.link]:tw-text-ink-2 [&_.link]:tw-no-underline [&_.link:hover]:tw-bg-surface-2 [&_.link:hover]:tw-text-ink-2 [&_.link.strong]:tw-font-semibold [&_.link.strong]:tw-text-ink';
const desktopNav = nav + ' [@media(max-width:720px)]:tw-hidden';
const avatar = 'tw-relative tw-inline-flex tw-size-6 tw-items-center tw-justify-center tw-rounded-full tw-bg-primary-soft tw-text-[12px] tw-font-bold tw-text-primary-dark';
const subnavButton = 'tw-inline-flex tw-min-h-10 tw-items-center tw-gap-2 tw-rounded tw-border-0 tw-px-3.5 tw-py-2';

const Brand = ({ href }) => (
  <Link className="tw-flex tw-items-center tw-gap-2.5 tw-border-0 tw-bg-transparent tw-p-0 tw-text-[18px] tw-font-bold tw-text-ink tw-no-underline hover:tw-text-ink" href={href} aria-label="CaRảnh – trang chủ">
    <span className="tw-flex tw-size-[30px] tw-items-center tw-justify-center tw-rounded tw-bg-primary" aria-hidden="true"><IconLogo /></span>CaRảnh
  </Link>
);

function SearchForm({ placeholder, label, onEmployerGo }) {
  const s = useSearch();
  const submit = (e) => {
    e.preventDefault();
    const term = s.value.trim();
    if (s.handlers.current.onSubmit) s.handlers.current.onSubmit(term);
    else if (onEmployerGo) onEmployerGo(term);
  };
  const change = (e) => {
    s.setValue(e.target.value);
    if (s.handlers.current.onInput) s.handlers.current.onInput(e.target.value.trim());
  };
  return (
    <form className="tw-m-0 tw-flex tw-flex-[1_1_320px] tw-gap-2" role="search" onSubmit={submit}>
      <label className="sr-only" htmlFor="q">{label ? 'Tìm ứng viên' : 'Tìm kiếm'}</label>
      <div className="tw-relative tw-flex tw-min-w-0 tw-flex-1 tw-items-center [&>svg]:tw-absolute [&>svg]:tw-left-3"><IconSearch />
        <input className="tw-min-h-[42px] tw-w-full tw-py-2.5 tw-pl-10 tw-pr-3 tw-text-[14px]" id="q" type="search" placeholder={placeholder} value={s.value} onChange={change} maxLength={label ? 200 : undefined} />
      </div>
      {label && <button type="submit" className="btn" style={{ color: '#5B6270' }}>{label}</button>}
    </form>
  );
}

function useInitial() {
  const [ch, setCh] = useState('T');
  useEffect(() => {
    const s = Auth.get();
    const n = s && s.user && s.user.user_metadata && s.user.user_metadata.full_name;
    if (n) setCh(n.trim().split(/\s+/).pop().charAt(0).toUpperCase());
  }, []);
  return ch;
}

const cur = (a, k) => (a === k ? { 'aria-current': 'page' } : {});

export function Header({ layout, active = '', cta }) {
  const router = useRouter();
  const dlg = useDialog();
  const ch = useInitial();
  const logout = () => { Auth.clear(); };

  if (layout === 'guest') {
    return (
      <header className={header}><div className={bar}><Brand href="/" />
        <SearchForm placeholder="Tìm tất cả thứ gì bạn muốn — vd: phục vụ, Hải Châu" />
        <nav className={desktopNav} aria-label="Khách">
          <Link className="link" href="/overview">Giới thiệu</Link>
          <button type="button" className="link" onClick={dlg.gate}>Xem công việc</button><span className="tw-mx-2 tw-h-[22px] tw-w-px tw-bg-line" aria-hidden="true" />
          <Link className="link strong" href="/login">Đăng nhập</Link>
          <Link className="btn btn-primary" style={{ marginLeft: 4 }} href="/register">Đăng ký</Link></nav></div></header>
    );
  }
  if (layout === 'plain') {
    return (
      <header className={header}><div className={wideBar}><Brand href="/" />
        {cta === 'login' && <Link className="btn" style={{ fontWeight: 700 }} href="/login">Đăng nhập</Link>}
        {cta === 'register' && <Link className="btn" style={{ fontWeight: 700 }} href="/register">Đăng ký</Link>}</div></header>
    );
  }
  if (layout === 'overview') {
    return (
      <header className={header}><div className={wideBar}><Brand href="/" />
        <nav className={nav} aria-label="Chính"><Link className="link strong" href="/">Xem việc làm</Link><Link className="link strong" href="/login">Đăng nhập</Link>
          <Link className="btn btn-primary" href="/register">Đăng ký</Link></nav></div></header>
    );
  }
  if (layout === 'seeker') {
    return (
      <header className={header}><div className={bar}><Brand href="/jobs" />
        <SearchForm placeholder="Tìm theo tên việc, quán, khu vực…" />
        <nav className={desktopNav} aria-label="Người tìm việc">
          <Link className="link strong" href="/my-jobs" {...cur(active, 'mine')}>Xem công việc</Link>
          <Link className="link strong" href="/profile" {...cur(active, 'profile')}><span className={avatar} aria-hidden="true">{ch}</span>Tài khoản</Link>
          <Link className="link" href="/" onClick={logout}><IconOut />Đăng xuất</Link></nav></div></header>
    );
  }
  // employer
  const items = [['candidates', '/candidates', 'Ứng viên'], ['positions', '/positions', 'Vị trí & tuyển dụng'],
    ['staff', '/staff-schedule', 'Lịch làm'], ['shop', '/shop', 'Hồ sơ cửa hàng']];
  return (
    <header className={header}><div className={bar}><Brand href="/candidates" />
      <SearchForm placeholder="Tên, kỹ năng, khu vực — vd: Minh An, pha chế, Hải Châu" label="Tìm"
        onEmployerGo={(term) => router.push('/candidates' + (term ? '?q=' + encodeURIComponent(term) : ''))} />
      <div className={nav}><Link className="link strong" href="/shop"><span className={avatar} aria-hidden="true">{ch}</span>Cửa hàng</Link>
        <Link className="link" href="/" onClick={logout}><IconOut />Đăng xuất</Link></div></div>
      <nav className="tw-border-0 tw-border-t tw-border-solid tw-border-line-3" aria-label="Nhà tuyển dụng">
        <div className="tw-mx-auto tw-flex tw-max-w-[1160px] tw-flex-wrap tw-items-center tw-gap-1.5 tw-px-5 tw-py-2">
        {items.map(([k, href, text]) => (
          <button key={k} type="button" className={subnavButton + (active === k ? ' tw-bg-primary-soft tw-font-semibold tw-text-primary-dark' : ' tw-bg-transparent tw-font-medium tw-text-ink-2')} onClick={() => router.push(href)} {...cur(active, k)}>{text}</button>
        ))}
        <button type="button" className={subnavButton + ' tw-ml-auto tw-bg-primary tw-font-semibold tw-text-white'} onClick={() => router.push('/new-post')} {...cur(active, 'new')}>+ Đăng tin tuyển</button>
      </div></nav></header>
  );
}

export function BottomNav({ layout, active = '' }) {
  const dlg = useDialog();
  const on = (k) => (active === k ? 'on' : undefined);
  let links = null;
  if (layout === 'guest') {
    links = (<>
      <Link href="/" className="on" aria-current="page"><IconHome />Trang chủ</Link>
      <button type="button" onClick={dlg.gate}><IconBrief />Xem công việc</button>
      <Link href="/overview"><IconInfo />Giới thiệu</Link><Link href="/login"><IconUser />Đăng nhập</Link></>);
  } else if (layout === 'seeker') {
    links = (<>
      <Link href="/jobs" className={on('home')}><IconHome />Trang chủ</Link><Link href="/my-jobs" className={on('mine')}><IconBrief />Công việc</Link>
      <Link href="/schedule" className={on('schedule')}><IconCal />Lịch</Link><Link href="/profile" className={on('profile')}><IconUser />Hồ sơ</Link></>);
  } else if (layout === 'employer') {
    links = (<>
      <Link href="/candidates" className={on('candidates')}><IconUser />Ứng viên</Link><Link href="/positions" className={on('positions')}><IconBrief />Vị trí</Link>
      <Link href="/staff-schedule" className={on('staff')}><IconCal />Lịch</Link><Link href="/shop" className={on('shop')}><IconShop />Cửa hàng</Link></>);
  }
  return links ? (
    <nav className="bottomnav tw-fixed tw-inset-x-0 tw-bottom-0 tw-z-[5] tw-hidden tw-justify-around tw-border-0 tw-border-t tw-border-solid tw-border-line tw-bg-white tw-px-2 tw-pb-1.5 tw-pt-1 [@media(max-width:720px)]:tw-flex [&>*]:tw-flex [&>*]:tw-min-h-12 [&>*]:tw-flex-1 [&>*]:tw-flex-col [&>*]:tw-items-center [&>*]:tw-gap-0.5 [&>*]:tw-border-0 [&>*]:tw-bg-transparent [&>*]:tw-py-1.5 [&>*]:tw-text-[11px] [&>*]:tw-font-medium [&>*]:tw-text-ink-3 [&>*]:tw-no-underline [&>.on]:tw-font-semibold [&>.on]:tw-text-primary" aria-label="Điều hướng nhanh">
      {links}
    </nav>
  ) : null;
}
