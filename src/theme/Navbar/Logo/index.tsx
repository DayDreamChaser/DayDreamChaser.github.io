import React from 'react';
import Logo from '@theme/Logo';
import {ColorModeToggle} from '../ColorModeToggle';

export default function NavbarLogo() {
  return (
    <>
      <Logo className="navbar__brand" titleClassName="navbar__title text--truncate" />
      <ColorModeToggle />
    </>
  );
}
