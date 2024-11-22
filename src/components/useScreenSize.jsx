import { useState, useEffect } from 'react';

export const useScreenSize = () => {
  const [mobileState, setMobile] = useState(false);

  useEffect(() => {
    const checkScreenSize = () => {
      setMobile(window.innerWidth < 768);  
    };

    checkScreenSize();

    window.addEventListener("resize", checkScreenSize);

    return () => window.removeEventListener("resize", checkScreenSize);  
  }, []);

  return mobileState;
};