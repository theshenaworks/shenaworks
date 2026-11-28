'use client'

import React, { useState } from 'react'

export function LocationMapBox({
  mapEmbedUrl,
  town,
  directionsUrl,
}: {
  mapEmbedUrl?: string
  town: string
  directionsUrl?: string
}) {
  const [loaded, setLoaded] = useState(false)

  if (!mapEmbedUrl) {
    return (
      <div className="mapbox" role="img" aria-label="Map placeholder">
        <p className="sm">
          The map appears here once the office address is confirmed. Maps are provided by Google and may set cookies.
        </p>
      </div>
    )
  }

  if (loaded) {
    return (
      <div className="mapbox" style={{ padding: 0, overflow: 'hidden' }}>
        <iframe
          title={`Shena Works Limited ${town} office on Google Maps`}
          src={mapEmbedUrl}
          width="100%"
          height="100%"
          style={{ border: 0, minHeight: '320px', display: 'block' }}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
        />
      </div>
    )
  }

  return (
    <div className="mapbox" role="region" aria-label={`${town} office map`}>
      <p className="sm">
        Interactive Google Map of our {town} office (Milimani). Maps are provided by Google and may set third-party cookies when loaded.
      </p>
      <div className="btns" style={{ marginTop: '16px', justifyContent: 'center' }}>
        <button type="button" className="btn sec" onClick={() => setLoaded(true)}>
          Load map
        </button>
        {directionsUrl ? (
          <a className="btn outl" href={directionsUrl} target="_blank" rel="noopener">
            Open in Google Maps
          </a>
        ) : null}
      </div>
    </div>
  )
}
