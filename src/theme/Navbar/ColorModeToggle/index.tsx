import React from 'react';
import {useColorMode} from '@docusaurus/theme-common';

// Navbar/Logo 已在站名后渲染按钮，留空主题默认的右侧位置。
export default function NavbarColorModeToggle() {
  return null;
}

export function ColorModeToggle() {
  const {colorMode, setColorMode} = useColorMode();
  const dark = colorMode === 'dark';
  const label = dark ? '切换到白天模式' : '切换到黑夜模式';
  return (
    <button type="button" className="clean-btn theme-switch" title={label} aria-label={label}
      onClick={() => setColorMode(dark ? 'light' : 'dark')}>
      <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor"
        strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path className="moon" d="M20.8 14.1A9 9 0 0 1 9.9 3.2 9 9 0 1 0 20.8 14.1Z"/>
        <g className="sun">
          <circle cx="12" cy="12" r="4"/>
          <path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.4 1.4m11.2 11.2L19 19M5 19l1.4-1.4M17.6 6.4 19 5"/>
        </g>
      </svg>
    </button>
  );
}
