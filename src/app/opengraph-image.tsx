import { ImageResponse } from 'next/og';
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { MARK, SEAL_KEY, SEAL_KEY_MARK } from '@/lib/seal-geometry';

/**
 * OG card — the dark canonical page: Key seal + wordmark lockup, the
 * positioning line as macro display, and the privacy promise below.
 * Ramp literals appear because the artifact is standalone.
 * The Key is one inline SVG built from the generated geometry (Satori
 * cannot shape Arabic); the remaining text uses static font instances
 * (Satori cannot ingest variable TTFs).
 */

// Rendered once at build time for the static export.
export const dynamic = 'force-static';
export const alt = 'Abdeen Labs · Private software. Clear boundaries.';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

// Key rendered at 72px via the 0–40 viewBox; the mark transform is in
// viewBox units, so it holds at any pixel size.
const SEAL = 72;

export default async function OGImage() {
  const [schibsted, geistMono] = await Promise.all([
    readFile(
      path.join(
        process.cwd(),
        'public/fonts/redline/static/SchibstedGrotesk.ttf',
      ),
    ),
    readFile(
      path.join(process.cwd(), 'public/fonts/redline/static/GeistMono.ttf'),
    ),
  ]);

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '64px 80px',
          background: '#090F1B',
          fontFamily: 'Geist Mono',
        }}
      >
        {/* Identification row — lockup left, reference code right */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            width: '100%',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
            {/* Key seal — one inline SVG from the generated geometry: sunken
                field, Accent hairline ring, and the mark's painted outline. */}
            <svg
              width={SEAL}
              height={SEAL}
              viewBox="0 0 40 40"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path d={SEAL_KEY.fieldPath} fill="#111827" />
              <path
                d={SEAL_KEY.ringPathEvenOdd}
                fillRule="evenodd"
                fill="#FF002B"
              />
              <g transform={SEAL_KEY_MARK.transform}>
                <path d={MARK.d} fill="#F5F9FF" />
              </g>
            </svg>
            <div
              style={{ width: 1, height: 44, background: '#303D57', display: 'flex' }}
            />
            <span
              style={{
                fontSize: 22,
                fontWeight: 500,
                letterSpacing: 4.84,
                color: '#F5F9FF',
              }}
            >
              ABDEEN LABS
            </span>
          </div>
          <span
            style={{
              fontSize: 18,
              fontWeight: 500,
              letterSpacing: 2,
              color: '#949FB4',
            }}
          >
            REF / ABDEEN.DEV
          </span>
        </div>

        {/* Positioning line with a quieter second line. */}
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <span
            style={{
              fontFamily: 'Schibsted Grotesk',
              fontWeight: 800,
              fontSize: 104,
              lineHeight: 0.92,
              letterSpacing: -5.7,
              color: '#F5F9FF',
            }}
          >
            PRIVATE SOFTWARE.
          </span>
          <span
            style={{
              fontFamily: 'Schibsted Grotesk',
              fontWeight: 800,
              fontSize: 104,
              lineHeight: 0.92,
              letterSpacing: -5.7,
              color: '#949FB4',
            }}
          >
            CLEAR BOUNDARIES.
          </span>
          <div
            style={{
              width: 180,
              height: 2,
              background: '#FF002B',
              marginTop: 40,
              display: 'flex',
            }}
          />
        </div>

        {/* Property and direct privacy promise. */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            width: '100%',
          }}
        >
          <span style={{ fontSize: 30, fontWeight: 500, color: '#F5F9FF' }}>
            abdeen.dev
          </span>
          <span
            style={{
              fontSize: 18,
              fontWeight: 500,
              letterSpacing: 2,
              color: '#949FB4',
            }}
          >
            NO ACCOUNT · OPEN SOURCE
          </span>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: 'Schibsted Grotesk', data: schibsted, weight: 800, style: 'normal' },
        { name: 'Geist Mono', data: geistMono, weight: 500, style: 'normal' },
      ],
    },
  );
}
