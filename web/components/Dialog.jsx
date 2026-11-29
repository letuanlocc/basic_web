'use client';
// Hộp thoại dùng chung (thay window.crDialog + data-gate + data-todo trong main.js).
import { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { IconClose } from './Icons';

const Ctx = createContext(null);
export const useDialog = () => useContext(Ctx);

export function DialogProvider({ children }) {
  const [dlg, setDlg] = useState(null); // { title, body, actions }
  const box = useRef(null);
  const close = useCallback(() => setDlg(null), []);

  // open({ title, body, actions }): actions là node React; bỏ trống thì có nút "Đã hiểu"
  const open = useCallback((d) => setDlg(d), []);
  // Đòi đăng nhập (thay data-gate); needLogin cho phép đổi tiêu đề và lời nhắn
  const needLogin = useCallback((title, body) => setDlg({
    title,
    body,
    actions: (<>
      <Link href="/login" className="btn btn-primary btn-block" style={{ marginTop: 4 }} onClick={close}>Đăng nhập</Link>
      <Link href="/register" className="btn btn-block" onClick={close}>Tạo tài khoản mới</Link>
    </>),
  }), [close]);
  const gate = useCallback(() => needLogin('Đăng nhập để xem chi tiết',
    'Bạn cần có tài khoản để xem chi tiết công việc, ứng tuyển và đăng ký lịch làm.'), [needLogin]);
  // Tính năng chưa làm (thay data-todo)
  const todo = useCallback((name) => setDlg({
    title: 'Tính năng chưa có sẵn',
    body: `“${name}” chưa được xây dựng. Hiện tại trang chỉ có giao diện, phần xử lý sẽ được bổ sung sau.`,
  }), []);

  useEffect(() => {
    if (!dlg) return undefined;
    const onKey = (e) => { if (e.key === 'Escape') close(); };
    document.addEventListener('keydown', onKey);
    const f = box.current && box.current.querySelector('button.btn, a.btn');
    if (f) f.focus();
    return () => document.removeEventListener('keydown', onKey);
  }, [dlg, close]);

  return (
    <Ctx.Provider value={{ open, close, gate, needLogin, todo }}>
      {children}
      <div className="overlay tw-fixed tw-inset-0 tw-z-[100] tw-flex tw-items-center tw-justify-center tw-bg-[rgba(16,24,40,.5)] tw-p-4" hidden={!dlg} onClick={(e) => { if (e.target === e.currentTarget) close(); }}>
        {dlg && (
          <div className="dialog tw-flex tw-w-full tw-max-w-[400px] tw-flex-col tw-gap-3 tw-rounded-lg tw-bg-white tw-p-6 tw-shadow-[0_20px_40px_rgba(16,24,40,.18)]" role="dialog" aria-modal="true" aria-labelledby="dlg-t" ref={box}>
            <div className="tw-flex tw-items-start tw-justify-between tw-gap-3"><h2 className="tw-m-0 tw-text-[18px] tw-font-bold" id="dlg-t">{dlg.title}</h2>
              <button type="button" className="-tw-mr-2 -tw-mt-2 tw-flex tw-size-10 tw-shrink-0 tw-items-center tw-justify-center tw-rounded tw-border-0 tw-bg-transparent tw-text-ink-3" aria-label="Đóng" onClick={close}><IconClose /></button></div>
            <p id="dlg-b" className="tw-m-0 tw-leading-[1.6] tw-text-ink-3">{dlg.body}</p>
            <div id="dlg-a" className="tw-flex tw-flex-col tw-gap-2.5">
              {dlg.actions || <button type="button" className="btn btn-primary" style={{ marginTop: 4 }} onClick={close}>Đã hiểu</button>}
            </div>
          </div>
        )}
      </div>
    </Ctx.Provider>
  );
}
