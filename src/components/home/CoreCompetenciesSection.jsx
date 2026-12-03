import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useData } from '../../context/DataContext'
import CompetencyIcon from '../common/CompetencyIcon'

const CARDS_PER_ROW = 3

function chunkIntoRows(items, size) {
  const rows = []
  for (let i = 0; i < items.length; i += size) {
    rows.push(items.slice(i, i + size))
  }
  return rows
}

export default function CoreCompetenciesSection() {
  const { competencies } = useData()
  const [hoveredKey, setHoveredKey] = useState(null)

  // Filter published competencies and sort by display order
  const displayList = (competencies || [])
    .filter((c) => c.published !== false)
    .sort((a, b) => (a.order || 99) - (b.order || 99))

  const rows = chunkIntoRows(displayList, CARDS_PER_ROW)

  return (
    <section
      style={{
        background: '#ffffff',
        color: '#212121',
        padding: '6rem 0 6.5rem',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      <div
        className="container"
        style={{
          maxWidth: 'min(1820px, 96vw)',
          margin: '0 auto',
          padding: '0 clamp(1.25rem, 3vw, 2.5rem)',
          position: 'relative',
          zIndex: 2,
        }}
      >
        {/* SECTION HEADER */}
        <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
          <div
            style={{
              fontFamily: "'Inter', Arial, sans-serif",
              fontSize: '0.85rem',
              fontWeight: 900,
              letterSpacing: '0.18em',
              textTransform: 'uppercase',
              color: '#760CB0',
              background: 'rgba(118, 12, 176, 0.08)',
              padding: '0.45rem 1.4rem',
              borderRadius: '999px',
              border: '1.5px solid rgba(118, 12, 176, 0.2)',
              display: 'inline-block',
              marginBottom: '1.2rem',
            }}
          >
            KEY CAPABILITIES
          </div>

          <h2
            style={{
              fontFamily: "'Inter', Arial, sans-serif",
              fontSize: 'clamp(2.8rem, 6vw, 4.2rem)',
              fontWeight: 900,
              color: '#111111',
              lineHeight: 1.1,
              marginBottom: '1rem',
              letterSpacing: '-0.02em',
              textTransform: 'uppercase',
            }}
          >
            CORE COMPETENCIES
          </h2>

          <p
            style={{
              fontFamily: "'Source Serif 4', Georgia, serif",
              fontSize: 'clamp(1.35rem, 2.8vw, 1.85rem)',
              fontWeight: 700,
              color: '#212121',
              maxWidth: '750px',
              margin: '0 auto 1.2rem',
              lineHeight: 1.35,
            }}
          >
            Sharing our best to help more communities succeed
          </p>

          <p
            style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: '1.05rem',
              color: '#555555',
              maxWidth: '680px',
              margin: '0 auto',
              lineHeight: 1.7,
              fontWeight: 450,
            }}
          >
            HIMAT Consulting combines research, technology, and sectoral expertise to strengthen humanitarian and development outcomes.
          </p>
        </div>
      </div>

      {/* ALTERNATING ANIMATED ROWS: Row 1 (Right->Left), Row 2 (Left->Right), Row 3 (Right->Left), ... */}
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          gap: '2.25rem',
          width: '100%',
          position: 'relative',
          zIndex: 2,
        }}
      >
        {rows.map((rowItems, rowIdx) => {
          // Even rows (1st, 3rd, ...) move Right-to-Left; Odd rows (2nd, 4th, ...) move Left-to-Right
          const isRightToLeft = rowIdx % 2 === 0
          // Repeat twice per half (4x total) so each 50% track span always exceeds wide desktop viewports
          const loopItems = [...rowItems, ...rowItems, ...rowItems, ...rowItems]
          const durationSecs = 38 + (rowIdx % 3) * 4

          return (
            <div
              key={rowIdx}
              className="comp-marquee-viewport"
              style={{
                width: '100%',
                overflow: 'hidden',
                padding: '0.5rem 0',
                maskImage: 'linear-gradient(to right, transparent 0%, black 4%, black 96%, transparent 100%)',
                WebkitMaskImage: 'linear-gradient(to right, transparent 0%, black 4%, black 96%, transparent 100%)',
              }}
            >
              <div
                className={`comp-marquee-track ${isRightToLeft ? 'comp-track-rtl-motion' : 'comp-track-ltr-motion'}`}
                style={{
                  display: 'flex',
                  alignItems: 'stretch',
                  width: 'max-content',
                  animationDuration: `${durationSecs}s`,
                }}
              >
                {loopItems.map((comp, itemIdx) => {
                  const compId = comp.id || comp.slug
                  const instanceKey = `${rowIdx}-${itemIdx}-${compId}`
                  const hasImage = Boolean(comp.image && comp.image.trim())
                  const targetUrl = comp.detailUrl || '/services'
                  const isHovered = hoveredKey === instanceKey

                  return (
                    <div
                      key={instanceKey}
                      className="comp-marquee-card-slot"
                      style={{
                        flexShrink: 0,
                        display: 'flex',
                      }}
                    >
                      <div
                        onMouseEnter={() => setHoveredKey(instanceKey)}
                        onMouseLeave={() => setHoveredKey(null)}
                        style={{
                          width: '100%',
                          background: isHovered ? 'linear-gradient(135deg, #760CB0 0%, #52077c 100%)' : '#ffffff',
                          borderRadius: '0px',
                          border: isHovered ? '1.5px solid #760CB0' : '1.5px solid #e5e7eb',
                          boxShadow: isHovered ? '0 20px 48px rgba(118, 12, 176, 0.28)' : '0 4px 16px rgba(0, 0, 0, 0.04)',
                          display: 'flex',
                          flexDirection: 'column',
                          height: '100%',
                          boxSizing: 'border-box',
                          overflow: 'hidden',
                          cursor: 'pointer',
                          transition: 'all 0.35s cubic-bezier(0.16, 1, 0.3, 1)',
                          transform: isHovered ? 'translateY(-6px)' : 'none',
                        }}
                        className={`competency-card-interactive ${isHovered ? 'is-hovered' : ''}`}
                      >
                        {/* 1. Top Image Frame (Consistent 16:9 Landscape Aspect Ratio) */}
                        <div
                          style={{
                            width: '100%',
                            aspectRatio: '16 / 9',
                            overflow: 'hidden',
                            position: 'relative',
                            background: 'linear-gradient(135deg, #32004a 0%, #760CB0 100%)',
                          }}
                        >
                          {hasImage ? (
                            <img
                              src={comp.image}
                              alt={comp.altText || comp.title}
                              loading="lazy"
                              style={{
                                width: '100%',
                                height: '100%',
                                objectFit: 'cover',
                                objectPosition: comp.focalPoint || 'center center',
                                display: 'block',
                                transition: 'transform 0.5s ease',
                                transform: isHovered ? 'scale(1.06)' : 'scale(1)',
                              }}
                              onError={(e) => {
                                e.currentTarget.style.display = 'none'
                                const parent = e.currentTarget.parentElement
                                if (parent) {
                                  const fallbackDiv = parent.querySelector('.placeholder-fallback')
                                  if (fallbackDiv) fallbackDiv.style.display = 'flex'
                                }
                              }}
                            />
                          ) : null}

                          {/* Placeholder Fallback if image not uploaded yet */}
                          <div
                            className="placeholder-fallback"
                            style={{
                              display: hasImage ? 'none' : 'flex',
                              position: 'absolute',
                              inset: 0,
                              alignItems: 'center',
                              justifyContent: 'center',
                              flexDirection: 'column',
                              gap: '0.65rem',
                              background: 'linear-gradient(135deg, #32004a 0%, #5a0886 100%)',
                              color: '#ffffff',
                              padding: '1.5rem',
                              textAlign: 'center',
                            }}
                          >
                            <div
                              style={{
                                width: '56px',
                                height: '56px',
                                borderRadius: '16px',
                                background: 'rgba(255, 255, 255, 0.15)',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                backdropFilter: 'blur(8px)',
                                boxShadow: '0 6px 18px rgba(0,0,0,0.2)',
                              }}
                            >
                              <CompetencyIcon id={compId} color="#ffffff" size={28} />
                            </div>
                            <span
                              style={{
                                fontFamily: "'Inter', Arial, sans-serif",
                                fontSize: '0.8125rem',
                                fontWeight: 800,
                                letterSpacing: '0.12em',
                                textTransform: 'uppercase',
                                color: 'rgba(255, 255, 255, 0.85)',
                              }}
                            >
                              {comp.category}
                            </span>
                          </div>
                        </div>

                        {/* 2. McKinsey Card Body (Title + Short Description) */}
                        <div
                          style={{
                            padding: '2.1rem 1.85rem',
                            display: 'flex',
                            flexDirection: 'column',
                            flex: 1,
                            gap: '0.9rem',
                            color: isHovered ? '#ffffff' : '#212121',
                            transition: 'color 0.25s ease',
                          }}
                        >
                          {/* Title (Clickable Link) */}
                          <Link
                            to={targetUrl}
                            style={{
                              textDecoration: 'none',
                              display: 'inline-flex',
                              alignItems: 'center',
                              gap: '0.45rem',
                              transition: 'color 0.25s ease',
                            }}
                            className="mckinsey-title-link"
                          >
                            <h3
                              style={{
                                fontFamily: "'Inter', Arial, sans-serif",
                                fontSize: '1.35rem',
                                fontWeight: 800,
                                margin: 0,
                                lineHeight: 1.3,
                                letterSpacing: '-0.01em',
                                color: isHovered ? '#ffffff' : '#111111',
                                transition: 'color 0.25s ease',
                              }}
                            >
                              {comp.title}
                            </h3>
                          </Link>

                          {/* Short Description */}
                          <p
                            style={{
                              fontFamily: "'Inter', sans-serif",
                              fontSize: '0.92rem',
                              color: isHovered ? 'rgba(255, 255, 255, 0.92)' : '#555555',
                              lineHeight: 1.68,
                              margin: 0,
                              fontWeight: 400,
                              transition: 'color 0.25s ease',
                            }}
                          >
                            {comp.description}
                          </p>
                        </div>
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>
          )
        })}
      </div>

      <style>{`
        .comp-marquee-card-slot {
          width: clamp(320px, 28vw, 440px);
          margin-right: clamp(1.25rem, 2vw, 2rem);
        }

        @media (max-width: 768px) {
          .comp-marquee-card-slot {
            width: clamp(275px, 76vw, 350px);
            margin-right: 1.15rem;
          }
        }

        @keyframes compMoveRightToLeft {
          0% {
            transform: translate3d(0, 0, 0);
          }
          100% {
            transform: translate3d(-50%, 0, 0);
          }
        }

        @keyframes compMoveLeftToRight {
          0% {
            transform: translate3d(-50%, 0, 0);
          }
          100% {
            transform: translate3d(0, 0, 0);
          }
        }

        .comp-track-rtl-motion {
          animation-name: compMoveRightToLeft;
          animation-timing-function: linear;
          animation-iteration-count: infinite;
          will-change: transform;
        }

        .comp-track-ltr-motion {
          animation-name: compMoveLeftToRight;
          animation-timing-function: linear;
          animation-iteration-count: infinite;
          will-change: transform;
        }

        .comp-marquee-viewport:hover .comp-marquee-track {
          animation-play-state: paused;
        }

        @media (prefers-reduced-motion: reduce) {
          .comp-marquee-track {
            animation: none !important;
          }
          .comp-marquee-viewport {
            overflow-x: auto !important;
          }
        }
      `}</style>
    </section>
  )
}
