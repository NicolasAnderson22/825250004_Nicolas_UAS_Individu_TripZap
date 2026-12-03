import React, { useEffect } from 'react';
import { PAGE_STYLES, PAGE_SCRIPTS } from '../data/pageAssets.js';

const scriptCache = new Map();
function injectScript(src) {
  if (scriptCache.has(src)) return scriptCache.get(src);
  const pending = new Promise((resolve, reject) => {
    const tag = document.createElement('script');
    tag.src = src;
    tag.async = false;
    tag.onload = resolve;
    tag.onerror = () => reject(new Error(`Failed to load ${src}`));
    document.body.appendChild(tag);
  });
  scriptCache.set(src, pending);
  return pending;
}

export default function PageAssetLoader({ page }) {
  useEffect(() => {
    let aborted = false;
    const mountedLinks = [];
    const mountedInline = [];
    const styleEntries = PAGE_STYLES[page] || [];
    const scriptEntries = PAGE_SCRIPTS[page] || [];

    const attachStyles = async () => {
      for (const entry of styleEntries) {
        if (aborted) return;
        if (entry.type === 'inline') {
          const styleTag = document.createElement('style');
          styleTag.dataset.tripzapOriginal = page;
          styleTag.textContent = entry.code;
          document.head.appendChild(styleTag);
          mountedInline.push(styleTag);
        } else {
          const linkTag = document.createElement('link');
          linkTag.rel = 'stylesheet';
          linkTag.href = entry.href;
          linkTag.media = entry.media || 'all';
          linkTag.dataset.tripzapOriginal = page;
          document.head.appendChild(linkTag);
          mountedLinks.push(linkTag);
          await new Promise((resolve) => {
            linkTag.onload = resolve;
            linkTag.onerror = resolve;
          });
        }
      }
    };

    const attachScripts = async () => {
      for (const entry of scriptEntries) {
        if (aborted) return;
        if (entry.type === 'src') {
          try { await injectScript(entry.src); } catch (error) { console.warn(error.message); }
        } else if (entry.type === 'inline') {
          const scriptTag = document.createElement('script');
          scriptTag.textContent = entry.code;
          scriptTag.dataset.tripzapOriginal = page;
          document.body.appendChild(scriptTag);
          mountedInline.push(scriptTag);
        }
      }
    };

    attachStyles().then(attachScripts).then(() => {
      if (aborted) return;
      const $ = window.jQuery;
      if ($ && $.fn && $.fn.slick) {
        $('.dreamit-slick-slider .default-slider').each(function () {
          const sliderEl = $(this);
          if (!sliderEl.hasClass('slick-initialized')) {
            sliderEl.slick({
              dots: false,
              infinite: true,
              centerMode: true,
              autoplay: true,
              autoplaySpeed: 7000,
              slidesToShow: 1,
              slidesToScroll: 1,
              centerPadding: '0',
              arrows: true,
              speed: 900,
              pauseOnHover: true,
              responsive: [{ breakpoint: 769, settings: { arrows: false } }],
            });
          }
        });
      }
      if (window.WOW) {
        try { new window.WOW().init(); } catch (error) { console.warn('WOW animation:', error); }
      }
      if (window.elementorFrontend && typeof window.elementorFrontend.init === 'function') {
        try { window.elementorFrontend.init(); } catch (error) { console.warn('Elementor init:', error); }
      }
      window.dispatchEvent(new Event('resize'));
    }).catch((error) => console.warn('Tripzap page resources:', error));
    return () => {
      aborted = true;
      mountedLinks.forEach((node) => node.remove());
      mountedInline.forEach((node) => node.remove());
    };
  }, [page]);
  return null;
}
