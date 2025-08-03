'use client';

import { useEffect } from 'react';

export default function BootstrapClient() {
  useEffect(() => {
    // Dynamically import Bootstrap JS only in the browser
    if (typeof window !== 'undefined') {
      import('bootstrap/dist/js/bootstrap.bundle.min.js').then(() => {
        console.log('Bootstrap loaded successfully');
      }).catch(err => {
        console.error('Error loading Bootstrap:', err);
      });
    }
  }, []);

  return null;
}
