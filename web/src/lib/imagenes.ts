// El CDN de Sanity redimensiona y convierte la imagen al vuelo con parámetros en la URL.
// Así una foto de varios MB subida desde el móvil no llega entera a la web.
export function optimizada(url: string | null | undefined, parametros: string): string {
  if (!url || !url.startsWith('https://cdn.sanity.io/')) return url ?? '';
  return `${url}${url.includes('?') ? '&' : '?'}${parametros}`;
}

// Los ejemplos de ordenadores y los componentes comparten la cuadrícula de tarjetas.
export const tamanosTarjetas = '(min-width: 64rem) 20rem, (min-width: 52.5rem) calc(33.333vw - 1.5rem), (min-width: 35rem) calc(50vw - 1.75rem), calc(100vw - 2.5rem)';
