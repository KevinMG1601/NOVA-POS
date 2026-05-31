
import React from 'react';

interface NovaLogoProps {
  size?: number;
  light?: boolean;
}

const NovaLogo: React.FC<NovaLogoProps> = ({ size = 28, light = false }) => (
  <span
    className="nova-brand"
    style={{ fontSize: size, color: light ? '#fff' : 'var(--ion-color-dark)' }}
  >
    NOVA<span> POS</span>
  </span>
);

export default NovaLogo;
