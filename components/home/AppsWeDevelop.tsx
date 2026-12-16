'use client';

import React, { useMemo, useState } from 'react';
import { developedAppGroups, type AppBrandGroup } from '../../data/home/apps';
import OrbitImages, { type OrbitImageItem } from './OrbitImages';

function BrandOrbit({
  group,
  paused,
}: {
  readonly group: AppBrandGroup;
  readonly paused: boolean;
}) {
  const orbitItems: readonly OrbitImageItem[] = useMemo(
    () =>
      group.apps.map((app) => ({
        src: app.iconSrc,
        alt: app.status ? `${app.name} (${app.status})` : app.name,
        href: app.href,
        surface: app.iconSurface ?? 'dark',
        fit: app.iconFit ?? 'contain',
        padding: app.iconPadding ?? 'sm',
      })),
    [group.apps],
  );

  return (
    <div className="apps_orbit_slot">
      <OrbitImages
        images={orbitItems}
        shape="ellipse"
        radiusX={340}
        radiusY={80}
        rotation={-8}
        duration={30}
        direction="normal"
        easing="linear"
        itemSize={90}
        itemRadius={14}
        depth={0.6}
        shadow={0.3}
        hoverScale={1.08}
        hoverSpeed={0.3}
        showPath
        pathColor="rgba(128, 128, 128, 0.35)"
        pathWidth={1.5}
        pathDash={0}
        fill
        draggable
        clickToFront={false}
        paused={paused}
        intro
        className="apps_orbit_canvas"
        centerContent={
          <img
            src={group.logoSrc}
            width={group.logoKind === 'mark' ? 68 : 170}
            height={68}
            loading="lazy"
            alt={group.logoAlt}
            className={
              group.logoKind === 'mark'
                ? 'apps_orbit_center_logo is-mark'
                : 'apps_orbit_center_logo'
            }
          />
        }
      />
    </div>
  );
}

export default function AppsWeDevelop() {
  const [paused, setPaused] = useState(false);

  return (
    <>
      <div className="problems_home_header-inner apps_home_divider" />
      <div className="apps_home_wrap" id="apps">
        <div className="apps_home_top">
          <div data-wf--global-eyebrow--variant="base" className="g_eyebrow apps_home_eyebrow">
            <div className="g_eyebrow_circle" />
            <div className="g_eyebrow_text u-text-style-large">Apps we develop</div>
          </div>
          <button
            type="button"
            aria-pressed={paused}
            aria-label={paused ? 'Play orbit animation' : 'Pause orbit animation'}
            title={paused ? 'Play orbit' : 'Pause orbit'}
            onClick={() => setPaused((current) => !current)}
            className="apps_motion_icon_btn"
          >
            {paused ? (
              <svg width="14" height="14" viewBox="0 0 14 14" fill="currentColor" aria-hidden="true">
                <path d="M3.5 2.2v9.6L11.5 7 3.5 2.2z" />
              </svg>
            ) : (
              <svg width="14" height="14" viewBox="0 0 14 14" fill="currentColor" aria-hidden="true">
                <rect x="3" y="2.2" width="2.6" height="9.6" rx="0.6" />
                <rect x="8.4" y="2.2" width="2.6" height="9.6" rx="0.6" />
              </svg>
            )}
          </button>
        </div>

        <div className="apps_orbits_center">
          {developedAppGroups.map((group) => (
            <BrandOrbit key={group.id} group={group} paused={paused} />
          ))}
        </div>
      </div>
    </>
  );
}
