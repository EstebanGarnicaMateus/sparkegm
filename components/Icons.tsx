
import React from 'react';

// A generic icon wrapper to apply common styles
const IconWrapper: React.FC<{ children: React.ReactNode; className?: string }> = ({ children, className }) => (
  <svg 
    xmlns="http://www.w3.org/2000/svg" 
    viewBox="0 0 24 24" 
    fill="currentColor" 
    className={`w-6 h-6 ${className}`}
  >
    {children}
  </svg>
);

export const MathIcon: React.FC<{ className?: string }> = ({ className }) => (
  <IconWrapper className={className}>
    <path d="M3.5 3.75a.75.75 0 00-1.5 0v16.5a.75.75 0 001.5 0V3.75z" />
    <path d="M10.028 4.88a.75.75 0 01.75-.75h.006a.75.75 0 01.75.75v.005a.75.75 0 01-.75.75h-.006a.75.75 0 01-.75-.75V4.88zM6.25 7.5a.75.75 0 00-1.5 0v1.5a.75.75 0 001.5 0V7.5zM10.88 9.116a.75.75 0 00-1.06-.027l-2.5 2.25a.75.75 0 001.032 1.088l2.5-2.25a.75.75 0 00.028-1.06zM14 7.5a.75.75 0 00-1.5 0v1.5a.75.75 0 001.5 0V7.5zM17.12 4.13a.75.75 0 01.12-1.06l2.5-2.25a.75.75 0 111.032 1.088l-2.5 2.25a.75.75 0 01-1.152-.278z" />
    <path fillRule="evenodd" d="M19.5 20.25a.75.75 0 000-1.5h-15a.75.75 0 000 1.5h15zM8.12 14.12a.75.75 0 01.12-1.06l2.5-2.25a.75.75 0 011.032 1.088l-2.5 2.25a.75.75 0 01-1.152-.278z" clipRule="evenodd" />
  </IconWrapper>
);


export const PhysicsIcon: React.FC<{ className?: string }> = ({ className }) => (
    <IconWrapper className={className}>
        <path fillRule="evenodd" d="M12.963 2.286a.75.75 0 00-1.071 1.052A6.75 6.75 0 0118 10.5a.75.75 0 01-1.5 0 5.25 5.25 0 00-4.537-5.214zM12 6.75a5.25 5.25 0 00-5.25 5.25.75.75 0 01-1.5 0A6.75 6.75 0 0112 5.25a.75.75 0 010 1.5z" clipRule="evenodd" />
        <path d="M12 10.5a1.5 1.5 0 113 0 1.5 1.5 0 01-3 0zm0-3a1.5 1.5 0 113 0 1.5 1.5 0 01-3 0zm-3 1.5a1.5 1.5 0 100-3 1.5 1.5 0 000 3zm-1.5 1.5a1.5 1.5 0 113 0 1.5 1.5 0 01-3 0zm0-3a1.5 1.5 0 113 0 1.5 1.5 0 01-3 0z" />
        <path d="M12.75 17.25a.75.75 0 00-1.5 0v.25H11a.75.75 0 000 1.5h.25v.25a.75.75 0 001.5 0v-.25H13a.75.75 0 000-1.5h-.25v-.25zM14.25 15a.75.75 0 01.75-.75h.01a.75.75 0 01.75.75v.01a.75.75 0 01-.75.75h-.01a.75.75 0 01-.75-.75v-.01zM17.25 15a.75.75 0 01.75-.75h.01a.75.75 0 01.75.75v.01a.75.75 0 01-.75.75h-.01a.75.75 0 01-.75-.75v-.01zM15.75 17.25a.75.75 0 00-1.5 0v.25H14a.75.75 0 000 1.5h.25v.25a.75.75 0 001.5 0v-.25H16a.75.75 0 000-1.5h-.25v-.25zM7.5 17.25a.75.75 0 00-1.5 0v.25H5.75a.75.75 0 000 1.5H6v.25a.75.75 0 001.5 0v-.25H7.75a.75.75 0 000-1.5H7.5v-.25z" />
    </IconWrapper>
);

export const CheckIcon: React.FC<{ className?: string }> = ({ className }) => (
    <IconWrapper className={className}>
        <path fillRule="evenodd" d="M19.916 4.626a.75.75 0 01.208 1.04l-9 13.5a.75.75 0 01-1.154.114l-6-6a.75.75 0 011.06-1.06l5.353 5.353 8.493-12.739a.75.75 0 011.04-.208z" clipRule="evenodd" />
    </IconWrapper>
);

export const CloseIcon: React.FC<{ className?: string }> = ({ className }) => (
    <IconWrapper className={className}>
        <path fillRule="evenodd" d="M5.47 5.47a.75.75 0 011.06 0L12 10.94l5.47-5.47a.75.75 0 111.06 1.06L13.06 12l5.47 5.47a.75.75 0 11-1.06 1.06L12 13.06l-5.47 5.47a.75.75 0 01-1.06-1.06L10.94 12 5.47 6.53a.75.75 0 010-1.06z" clipRule="evenodd" />
    </IconWrapper>
);

export const LockIcon: React.FC<{ className?: string }> = ({ className }) => (
    <IconWrapper className={className}>
        <path fillRule="evenodd" d="M12 1.5a5.25 5.25 0 00-5.25 5.25v3a3 3 0 00-3 3v6.75a3 3 0 003 3h10.5a3 3 0 003-3v-6.75a3 3 0 00-3-3v-3A5.25 5.25 0 0012 1.5zm-3.75 5.25v3a.75.75 0 001.5 0v-3a3.75 3.75 0 117.5 0v3a.75.75 0 001.5 0v-3A5.25 5.25 0 0012 1.5a5.25 5.25 0 00-5.25 5.25z" clipRule="evenodd" />
    </IconWrapper>
);

export const StarIcon: React.FC<{ className?: string }> = ({ className }) => (
    <IconWrapper className={className}>
      <path fillRule="evenodd" d="M10.788 3.21c.448-1.077 1.976-1.077 2.424 0l2.082 5.007 5.404.433c1.164.093 1.636 1.545.749 2.305l-4.117 3.527 1.257 5.273c.271 1.136-.964 2.033-1.96 1.425L12 18.354 7.373 21.18c-.996.608-2.231-.29-1.96-1.425l1.257-5.273-4.117-3.527c-.887-.76-.415-2.212.749-2.305l5.404-.433 2.082-5.007z" clipRule="evenodd" />
    </IconWrapper>
);