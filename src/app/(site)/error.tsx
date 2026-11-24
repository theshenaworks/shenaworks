'use client'

import React from 'react'

export default function ErrorPage({ reset }: { error: Error; reset: () => void }) {
  const phoneE164 = '+254718971896'
  const phoneDisplay = '+254 718 971 896'

  return (
    <main id="main">
      <div className="ph-head">
        <div className="wrap">
          <p className="over">Error</p>
          <h1 className="h1">Something went wrong on our side</h1>
          <p className="lead">
            Please try again in a minute. If you were sending an enquiry, call or WhatsApp us on{' '}
            {phoneDisplay} so it isn’t lost.
          </p>
        </div>
      </div>

      <section className="u-padding-0-0-96px">
        <div className="wrap">
          <div className="btns">
            <button className="btn sec" type="button" onClick={() => reset()}>
              Try again
            </button>
            <a className="btn outl" href={`tel:${phoneE164}`}>
              Call us
            </a>
          </div>
        </div>
      </section>
    </main>
  )
}
