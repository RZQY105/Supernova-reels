import React from 'react';
import {
  AbsoluteFill,
  Audio,
  Img,
  Sequence,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import { loadFont } from '@remotion/google-fonts/PlusJakartaSans';

const { fontFamily } = loadFont('normal', {
  weights: ['400', '600', '700', '800'],
  subsets: ['latin'],
});

const COLORS = {
  bgDark: '#092B04',
  bgPrimary: '#124E09',
  bgLight: '#1A6B0E',
  white: '#FFFFFF',
  softMint: '#D1FAE5',
  cardBg: 'rgba(255, 255, 255, 0.08)',
  cardBorder: 'rgba(255, 255, 255, 0.18)',
};

const DynamicBackground: React.FC = () => {
  const frame = useCurrentFrame();

  const orb1Y = interpolate(frame, [0, 360], [-100, 150]);
  const orb2Y = interpolate(frame, [0, 360], [150, -120]);
  const rotateRing = interpolate(frame, [0, 360], [0, 90]);

  return (
    <AbsoluteFill
      style={{
        background: `radial-gradient(circle at 50% 30%, ${COLORS.bgLight} 0%, ${COLORS.bgPrimary} 45%, ${COLORS.bgDark} 100%)`,
        overflow: 'hidden',
      }}
    >
      <div
        style={{
          position: 'absolute',
          top: '15%',
          left: '-20%',
          width: 700,
          height: 700,
          borderRadius: '50%',
          background:
            'radial-gradient(circle, rgba(255,255,255,0.09) 0%, transparent 70%)',
          transform: `translateY(${orb1Y}px)`,
        }}
      />

      <div
        style={{
          position: 'absolute',
          bottom: '10%',
          right: '-25%',
          width: 800,
          height: 800,
          borderRadius: '50%',
          background:
            'radial-gradient(circle, rgba(209,250,229,0.07) 0%, transparent 70%)',
          transform: `translateY(${orb2Y}px)`,
        }}
      />

      <div
        style={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          width: 920,
          height: 920,
          marginLeft: -460,
          marginTop: -460,
          border: '1px solid rgba(255, 255, 255, 0.06)',
          borderRadius: '50%',
          transform: `rotate(${rotateRing}deg)`,
        }}
      />
      <div
        style={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          width: 720,
          height: 720,
          marginLeft: -360,
          marginTop: -360,
          border: '1px dashed rgba(255, 255, 255, 0.08)',
          borderRadius: '50%',
          transform: `rotate(-${rotateRing * 1.5}deg)`,
        }}
      />
    </AbsoluteFill>
  );
};

export const SupernovaReels: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  const logoSpring = spring({
    frame,
    fps,
    config: { damping: 14, stiffness: 100 },
  });

  const sloganOpacity = interpolate(frame, [30, 55], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const sloganY = interpolate(frame, [30, 55], [25, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const ctaSpring = spring({
    frame: frame - 240,
    fps,
    config: { damping: 13 },
  });

  const services = [
    {
      title: 'Precision Haircut',
      desc: 'Potongan presisi sesuai karakter & bentuk wajah',
    },
    {
      title: 'Fade & Taper Styling',
      desc: 'Gradasi halus dengan detail rapi & bersih',
    },
    {
      title: 'Beard Trim & Grooming',
      desc: 'Perawatan kumis, jenggot & penyegaran wajah',
    },
    {
      title: 'Hair Tonic & Styling',
      desc: 'Nutrisi rambut sehat dengan hasil tataan maksimal',
    },
  ];

  return (
    <AbsoluteFill style={{ fontFamily, color: COLORS.white }}>
      <DynamicBackground />

      <Audio
        src={staticFile('bgm.mp3')}
        volume={(f) =>
          interpolate(
            f,
            [0, 30, durationInFrames - 45, durationInFrames],
            [0, 0.65, 0.65, 0],
            { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
          )
        }
      />

      {/* SCENE 1: BRAND INTRO & SLOGAN (0 - 4 Detik) */}
      <Sequence from={0} durationInFrames={120}>
        <AbsoluteFill
          style={{
            justifyContent: 'center',
            alignItems: 'center',
            padding: '0 70px',
            textAlign: 'center',
          }}
        >
          <div
            style={{
              transform: `scale(${logoSpring})`,
              width: 540,
              height: 540,
              borderRadius: 48,
              overflow: 'hidden',
              boxShadow: '0 30px 70px rgba(0, 0, 0, 0.45)',
              border: `2px solid ${COLORS.cardBorder}`,
              marginBottom: 56,
            }}
          >
            <Img
              src={staticFile('logo.png')}
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
              }}
            />
          </div>

          <div
            style={{
              width: interpolate(frame, [20, 45], [0, 140], {
                extrapolateLeft: 'clamp',
                extrapolateRight: 'clamp',
              }),
              height: 4,
              backgroundColor: COLORS.softMint,
              borderRadius: 2,
              marginBottom: 32,
            }}
          />

          <div
            style={{
              opacity: sloganOpacity,
              transform: `translateY(${sloganY}px)`,
              fontSize: 42,
              fontWeight: 700,
              lineHeight: 1.4,
              color: COLORS.white,
              letterSpacing: 0.5,
            }}
          >
            “Jangan lupa bersyukur
            <br />
            <span style={{ color: COLORS.softMint }}>dan bercukur.”</span>
          </div>
        </AbsoluteFill>
      </Sequence>

      {/* SCENE 2: LAYANAN KAMI (4 - 8 Detik) */}
      <Sequence from={120} durationInFrames={120}>
        <AbsoluteFill
          style={{
            justifyContent: 'center',
            padding: '0 64px',
          }}
        >
          <div style={{ marginBottom: 48 }}>
            <div
              style={{
                fontSize: 24,
                fontWeight: 700,
                letterSpacing: 4,
                color: COLORS.softMint,
                textTransform: 'uppercase',
                marginBottom: 12,
              }}
            >
              SUPERNOVA® BARBERSHOP
            </div>
            <div
              style={{
                fontSize: 54,
                fontWeight: 800,
                lineHeight: 1.15,
              }}
            >
              Tampil Rapi,
              <br />
              Percaya Diri.
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
            {services.map((item, idx) => {
              const cardSpring = spring({
                frame: frame - 120 - idx * 10,
                fps,
                config: { damping: 14 },
              });

              return (
                <div
                  key={item.title}
                  style={{
                    opacity: cardSpring,
                    transform: `translateY(${interpolate(
                      cardSpring,
                      [0, 1],
                      [40, 0]
                    )}px)`,
                    backgroundColor: COLORS.cardBg,
                    border: `1px solid ${COLORS.cardBorder}`,
                    borderRadius: 24,
                    padding: '28px 34px',
                  }}
                >
                  <div
                    style={{
                      fontSize: 34,
                      fontWeight: 700,
                      color: COLORS.white,
                      marginBottom: 8,
                      display: 'flex',
                      alignItems: 'center',
                      gap: 14,
                    }}
                  >
                    <span
                      style={{
                        width: 12,
                        height: 12,
                        borderRadius: '50%',
                        backgroundColor: COLORS.softMint,
                        display: 'inline-block',
                      }}
                    />
                    {item.title}
                  </div>
                  <div
                    style={{
                      fontSize: 25,
                      fontWeight: 400,
                      color: 'rgba(255,255,255,0.78)',
                      paddingLeft: 26,
                    }}
                  >
                    {item.desc}
                  </div>
                </div>
              );
            })}
          </div>
        </AbsoluteFill>
      </Sequence>

      {/* SCENE 3: JAM BUKA & CLOSING (8 - 12 Detik) */}
      <Sequence from={240} durationInFrames={120}>
        <AbsoluteFill
          style={{
            justifyContent: 'center',
            alignItems: 'center',
            padding: '0 64px',
            textAlign: 'center',
          }}
        >
          <div
            style={{
              transform: `scale(${ctaSpring})`,
              width: 180,
              height: 180,
              borderRadius: 36,
              overflow: 'hidden',
              border: `2px solid ${COLORS.cardBorder}`,
              marginBottom: 40,
              boxShadow: '0 16px 40px rgba(0,0,0,0.35)',
            }}
          >
            <Img
              src={staticFile('logo.png')}
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            />
          </div>

          <div
            style={{
              opacity: ctaSpring,
              fontSize: 26,
              fontWeight: 700,
              letterSpacing: 4,
              color: COLORS.softMint,
              textTransform: 'uppercase',
              marginBottom: 16,
            }}
          >
            JAM OPERASIONAL
          </div>

          <div
            style={{
              transform: `scale(${ctaSpring})`,
              backgroundColor: COLORS.white,
              color: COLORS.bgDark,
              borderRadius: 32,
              padding: '44px 52px',
              width: '100%',
              boxShadow: '0 25px 60px rgba(0, 0, 0, 0.4)',
              marginBottom: 48,
            }}
          >
            <div
              style={{
                fontSize: 30,
                fontWeight: 700,
                color: COLORS.bgPrimary,
                marginBottom: 12,
              }}
            >
              BUKA SETIAP HARI
            </div>
            <div
              style={{
                fontSize: 56,
                fontWeight: 800,
                letterSpacing: -1,
                lineHeight: 1.1,
              }}
            >
              09.00 – 22.00
            </div>
            <div
              style={{
                fontSize: 26,
                fontWeight: 600,
                color: '#475569',
                marginTop: 12,
              }}
            >
              09.00 Pagi s/d 10.00 Malam
            </div>
          </div>

          <div
            style={{
              opacity: ctaSpring,
              fontSize: 32,
              fontWeight: 600,
              color: COLORS.white,
              lineHeight: 1.4,
            }}
          >
            Siap merapikan gaya rambut Anda hari ini.
            <br />
            <span style={{ color: COLORS.softMint, fontWeight: 800 }}>
              SUPERNOVA®
            </span>
          </div>
        </AbsoluteFill>
      </Sequence>
    </AbsoluteFill>
  );
};
