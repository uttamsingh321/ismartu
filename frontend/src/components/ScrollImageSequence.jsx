import { useEffect, useRef, useState } from 'react';
import { Film } from 'lucide-react';
import { useScrollProgress } from '../hooks/useScrollProgress';

const SEQUENCE_FRAMES = [
  {
    src: '/ismartu-images/image18.png',
    label: 'D-198 Sector 63 · Flagship Campus',
    stage: '01 · Campus Intake',
  },
  {
    src: '/ismartu-images/image15.jpeg',
    label: 'FUJI NXT III High-Speed SMT Lines',
    stage: '02 · Surface Mount',
  },
  {
    src: '/ismartu-images/image31.png',
    label: 'Automated 3D AOI & SPI Inspection',
    stage: '03 · Optical QA',
  },
  {
    src: '/ismartu-images/image35.png',
    label: 'On-Site Nitrogen Reflow & Climate Control',
    stage: '04 · Nitrogen Reflow',
  },
  {
    src: '/ismartu-images/image16.jpeg',
    label: 'ESD S20.20 Cleanroom Assembly Floor',
    stage: '05 · Line Assembly',
  },
  {
    src: '/ismartu-images/image21.jpeg',
    label: 'Multi-Stage Calibration & Firmware Flash',
    stage: '06 · Calibration',
  },
  {
    src: '/ismartu-images/image22.jpeg',
    label: '300 m²+ Reliability & Drop Test Lab',
    stage: '07 · Reliability Lab',
  },
  {
    src: '/ismartu-images/image23.jpeg',
    label: 'SAP + MOM Serialized OQC & Dispatch',
    stage: '08 · Final Dispatch',
  },
  {
    src: '/ismartu-images/image1.png',
    label: 'C-39 Phase II · 25,000 m² 5G Hub',
    stage: '09 · Scale Ready',
  },
];

export default function ScrollImageSequence() {
  const containerRef = useRef(null);
  const canvasRef = useRef(null);
  const imagesRef = useRef([]);
  const [loadedCount, setLoadedCount] = useState(0);
  const progress = useScrollProgress(containerRef);

  useEffect(() => {
    let active = true;
    imagesRef.current = SEQUENCE_FRAMES.map((frame) => {
      const img = new Image();
      img.src = frame.src;
      img.onload = () => {
        if (active) setLoadedCount((c) => c + 1);
      };
      return img;
    });
    return () => {
      active = false;
    };
  }, []);

  const totalFrames = SEQUENCE_FRAMES.length;
  const exactFrame = progress * (totalFrames - 1);
  const frameIndex = Math.min(totalFrames - 1, Math.floor(exactFrame));
  const nextIndex = Math.min(totalFrames - 1, frameIndex + 1);
  const blend = exactFrame - frameIndex;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const width = canvas.clientWidth;
    const height = canvas.clientHeight;
    if (!width || !height) return;

    if (canvas.width !== Math.round(width * dpr) || canvas.height !== Math.round(height * dpr)) {
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
    }

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, width, height);

    const drawCover = (img, alpha, zoom) => {
      if (!img || !img.complete || !img.naturalWidth) return;
      const imgRatio = img.naturalWidth / img.naturalHeight;
      const boxRatio = width / height;
      let drawW = width;
      let drawH = height;
      if (imgRatio > boxRatio) {
        drawH = height * zoom;
        drawW = drawH * imgRatio;
      } else {
        drawW = width * zoom;
        drawH = drawW / imgRatio;
      }
      const dx = (width - drawW) / 2;
      const dy = (height - drawH) / 2;
      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.drawImage(img, dx, dy, drawW, drawH);
      ctx.restore();
    };

    const currentImg = imagesRef.current[frameIndex];
    const nextImg = imagesRef.current[nextIndex];
    drawCover(currentImg, 1, 1 + blend * 0.04);
    if (nextIndex !== frameIndex && blend > 0.02) {
      drawCover(nextImg, blend, 1.04 - blend * 0.04);
    }
  }, [frameIndex, nextIndex, blend, loadedCount]);

  const activeFrame = SEQUENCE_FRAMES[frameIndex];

  return (
    <section
      ref={containerRef}
      className="relative h-[230vh] bg-[#070709] text-white"
      aria-label="Manufacturing line image sequence scrubbing"
    >
      <div className="sticky top-16 flex h-[calc(100dvh-4rem)] flex-col justify-center overflow-hidden px-4 py-6 sm:px-6 lg:px-8">
        <div className="mx-auto w-full max-w-7xl">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <div className="inline-flex items-center gap-2 font-mono text-xs font-semibold tracking-wider text-[#F5C451] uppercase">
                <Film className="h-3.5 w-3.5" />
                Scroll-Driven Image Sequence Scrubbing
              </div>
              <h2 className="mt-1.5 font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
                Shop-Floor Sequence: SMT to Dispatch
                <span className="text-[#E30613]">.</span>
              </h2>
            </div>

            <div className="flex items-center gap-3 font-mono text-xs">
              <span className="rounded-md border border-white/15 bg-white/5 px-2.5 py-1 text-neutral-300">
                FRAME {String(frameIndex + 1).padStart(2, '0')} /{' '}
                {String(totalFrames).padStart(2, '0')}
              </span>
              <span className="text-[#F5C451]">{Math.round(progress * 100)}%</span>
            </div>
          </div>

          <div className="relative mt-5 overflow-hidden rounded-2xl border border-white/15 bg-[#0e0f14] shadow-2xl">
            <canvas
              ref={canvasRef}
              className="h-[46vh] w-full sm:h-[54vh]"
            />
            <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/40 to-transparent p-5 sm:p-6">
              <div className="font-mono text-[11px] font-semibold tracking-wider text-[#E30613] uppercase">
                {activeFrame.stage}
              </div>
              <div className="mt-1 font-display text-lg font-bold text-white sm:text-xl">
                {activeFrame.label}
              </div>
            </div>
          </div>

          {/* Scrubber Timeline */}
          <div className="mt-4 grid grid-cols-9 gap-1.5">
            {SEQUENCE_FRAMES.map((frame, idx) => (
              <div key={frame.stage} className="space-y-1">
                <div className="h-1.5 overflow-hidden rounded-full bg-white/10">
                  <div
                    className="h-full bg-[#E30613] transition-all duration-150"
                    style={{
                      width:
                        idx < frameIndex
                          ? '100%'
                          : idx === frameIndex
                            ? `${Math.max(15, Math.round(blend * 100))}%`
                            : '0%',
                    }}
                  />
                </div>
                <div
                  className={`hidden truncate font-mono text-[9px] uppercase sm:block ${
                    idx === frameIndex ? 'text-[#F5C451]' : 'text-neutral-500'
                  }`}
                >
                  {frame.stage}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
