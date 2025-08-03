// components/ClientScripts.js
'use client';

import { useEffect } from 'react';

export default function ClientScripts() {
  useEffect(() => {
    const loadScript = (src) =>
      new Promise((resolve, reject) => {
        const script = document.createElement('script');
        script.src = src;
        script.async = true;
        script.onload = resolve;
        script.onerror = reject;
        document.body.appendChild(script);
      });

    async function loadScripts() {
      try {
        await loadScript('/js/jquery.min.js');
        await loadScript('/js/popper.min.js');
        await loadScript('/js/bootstrap.min.js');
        await loadScript('/js/jquery.easing.1.3.js');
        await loadScript('/js/jquery.waypoints.min.js');
        await loadScript('/js/jquery.stellar.min.js');
        await loadScript('/js/owl.carousel.min.js');
        await loadScript('/js/jquery.magnific-popup.min.js');
        await loadScript('/js/jquery.animateNumber.min.js');
        await loadScript('/js/bootstrap-datepicker.js');
        await loadScript('/js/scrollax.min.js');
        await loadScript('/js/google-map.js');
        await loadScript('/js/main.js');
      } catch (err) {
        console.error('Script loading failed:', err);
      }
    }

    loadScripts();
  }, []);

  return null;
}
