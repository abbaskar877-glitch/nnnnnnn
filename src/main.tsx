import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import './index.css';
import { getCurrentUiLang } from './lib/prefs.ts';

if (typeof window !== 'undefined' && typeof window.fetch === 'function') {
  const nativeFetch = window.fetch.bind(window);
  const wrappedFetch: typeof window.fetch = (input: RequestInfo | URL, init?: RequestInit) => {
    try {
      const rawUrl =
        typeof input === 'string'
          ? input
          : input instanceof URL
            ? input.toString()
            : input.url;

      const parsed = new URL(rawUrl, window.location.origin);
      if (parsed.origin === window.location.origin && parsed.pathname.startsWith('/api/')) {
        const uiLang = getCurrentUiLang();
        const method = (init?.method || (input instanceof Request ? input.method : 'GET')).toUpperCase();
        if (
          (method === 'GET' || method === 'HEAD') &&
          !parsed.pathname.startsWith('/api/ui-translate') &&
          !parsed.searchParams.has('uiLang')
        ) {
          parsed.searchParams.set('uiLang', uiLang);
        }
        const headers = new Headers(
          init?.headers || (input instanceof Request ? input.headers : undefined),
        );
        if (!headers.has('X-UI-Lang')) {
          headers.set('X-UI-Lang', uiLang);
        }
        const nextUrl =
          rawUrl.startsWith('http://') || rawUrl.startsWith('https://')
            ? parsed.toString()
            : `${parsed.pathname}${parsed.search}${parsed.hash}`;

        if (input instanceof Request) {
          return nativeFetch(new Request(nextUrl, input), { ...init, headers });
        }
        return nativeFetch(nextUrl, { ...init, headers });
      }
    } catch {
      // fall back to native fetch
    }
    return nativeFetch(input, init);
  };

  try {
    const desc = Object.getOwnPropertyDescriptor(window, 'fetch');
    if (desc && !desc.configurable) {
      if (desc.writable) {
        window.fetch = wrappedFetch;
      }
    } else {
      Object.defineProperty(window, 'fetch', {
        value: wrappedFetch,
        writable: true,
        configurable: true,
        enumerable: desc?.enumerable ?? true,
      });
    }
  } catch {
    // Ignore if environment forbids overriding window.fetch
  }
}

createRoot(document.getElementById('root')!).render(<App />);
