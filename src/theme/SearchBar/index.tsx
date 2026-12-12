import React, {useEffect} from 'react';
import Link from '@docusaurus/Link';
import {useHistory} from '@docusaurus/router';

export default function SearchBar() {
  const history = useHistory();
  useEffect(() => {
    function openSearch(event: KeyboardEvent) {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        const input = document.querySelector<HTMLInputElement>('input[type="search"][name="q"]');
        if (input) input.focus();
        else history.push('/search/');
      }
    }
    window.addEventListener('keydown', openSearch);
    return () => window.removeEventListener('keydown', openSearch);
  }, [history]);

  return (
    <Link to="/search/" aria-label="Search" title="搜索 (Ctrl / ⌘ + K)" isNavLink activeClassName="navbar__link--active">
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor"
        strokeWidth="2" strokeLinecap="round" aria-hidden="true">
        <circle cx="10.5" cy="10.5" r="7.5"/>
        <path d="m16 16 5 5"/>
      </svg>
      <span>Search</span>
    </Link>
  );
}
