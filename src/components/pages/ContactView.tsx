import Link from 'next/link'
/* eslint-disable @next/next/no-img-element */
// Converted from docs/reference/contact.html via .parity/generated/contact/main.contact.tsx
import React from 'react'
import { ContactBehaviors } from './ContactBehaviors'
import { LiveFormNoscript, LiveFormTurnstile } from '@/components/site/LiveFormProtections'

export interface ContactSelectOption {
  value: string
  label: string
}

export interface ContactOfficeItem {
  name: string
  description: string
}

export interface ContactViewProps {
  overline: string
  heading: string
  lead: string
  services: ContactSelectOption[]
  equipmentOptions: ContactSelectOption[]
  phoneDisplay: string
  phoneHref: string
  whatsappHref: string
  email: string
  offices: ContactOfficeItem[]
  parityMode?: boolean
}

export function ContactView(props: ContactViewProps) {
  const {
    overline,
    heading,
    lead,
    services,
    equipmentOptions,
    phoneDisplay,
    phoneHref,
    whatsappHref,
    email,
    offices,
    parityMode = false,
  } = props

  return (
    <main id="main">
      <ContactBehaviors />
      <div className="ph-head">
        <div className="wrap">
          <nav className="crumbs dk" aria-label="Breadcrumb">
            <Link href="/">
              Home
            </Link>
            <span aria-hidden="true">
              /
            </span>
            <span aria-current="page">
              Contact
            </span>
          </nav>
          {" "}
          <p className="over">
            {overline}
          </p>
          {" "}
          <h1 className="h1">
            {heading}
          </h1>
          {" "}
          <p className="lead">
            {lead}
          </p>
        </div>
      </div>
      {" "}
      <div className="wrap cwrap">
        <form className="f" id="cf" method="post" action="/api/enquiry" encType="multipart/form-data" noValidate aria-label="Enquiry form">
          <LiveFormNoscript
            parityMode={parityMode}
            phoneDisplay={phoneDisplay}
            phoneHref={phoneHref}
            whatsappHref={whatsappHref}
            email={email}
          />
          <div className="sum" id="sum" role="alert" tabIndex={-1} hidden>
            <h2 id="st"></h2>
            <ul id="sl"></ul>
          </div>
          {" "}
          <p className="help u-margin-0">
            * required
          </p>
          {" "}
          <fieldset>
            <legend>
              What can we help with? *
            </legend>
            <div className="rcs">
              <label className="rc">
                <input type="radio" name="type" value="project" defaultChecked />
                Build or renovate a project
              </label>
              <label className="rc">
                <input type="radio" name="type" value="hire" />
                Hire equipment
              </label>
              <label className="rc">
                <input type="radio" name="type" value="consultation" />
                Design, estimate or consultation
              </label>
              <label className="rc">
                <input type="radio" name="type" value="other" />
                Something else (suppliers, subcontractors, jobs)
              </label>
            </div>
          </fieldset>
          {" "}
          <div className="hp" aria-hidden="true">
            <label>
              Company website
              <input type="text" name="company_website" tabIndex={-1} autoComplete="off" />
            </label>
          </div>
          {" "}
          <input type="hidden" name="sourcePage" value="/contact" />
          {" "}
          <div className="row2">
            <div className="fw">
              <label htmlFor="name">
                Your name *
              </label>
              <input id="name" name="name" type="text" autoComplete="name" />
            </div>
            <div className="fw">
              <label htmlFor="phone">
                Phone number *
              </label>
              <input id="phone" name="phone" type="tel" autoComplete="tel" aria-describedby="phh" />
              <p className="help" id="phh">
                We’ll call or WhatsApp you on this number.
              </p>
            </div>
          </div>
          {" "}
          <div className="row2">
            <div className="fw">
              <label htmlFor="email">
                Email (optional)
              </label>
              <input id="email" name="email" type="email" autoComplete="email" />
            </div>
            <div className="fw">
              <label htmlFor="org">
                Company or organisation (optional)
              </label>
              <input id="org" name="organisation" type="text" autoComplete="organization" />
            </div>
          </div>
          {" "}
          <div className="row2">
            <div className="fw" data-t="project consultation">
              <label htmlFor="service">
                Service *
              </label>
              <select id="service" name="service">
                <option value="">
                  Choose a service
                </option>
                {services.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>
            {" "}
            <div className="fw" data-t="hire" hidden>
              <label htmlFor="equipment">
                Machine *
              </label>
              <select id="equipment" name="equipment">
                <option value="">
                  Choose a machine or type
                </option>
                {equipmentOptions.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>
            {" "}
            <div className="fw" data-t="project hire consultation">
              <label htmlFor="location">
                {"Site location "}
                <span data-t-req="">
                  *
                </span>
              </label>
              <input id="location" name="location" type="text" autoComplete="address-level2" aria-describedby="lch" />
              <p className="help" id="lch">
                Town, area or road, e.g. Makutano, Meru.
              </p>
            </div>
          </div>
          {" "}
          <div className="row2" data-t="hire" hidden>
            <div className="fw">
              <label htmlFor="start">
                Start date *
              </label>
              <input id="start" name="hireStart" type="date" />
            </div>
            <div className="fw">
              <label htmlFor="dur">
                How long do you need it? *
              </label>
              <select id="dur" name="hireDuration">
                <option value="">
                  Choose a duration
                </option>
                <option>
                  1 day
                </option>
                <option>
                  2–6 days
                </option>
                <option>
                  1–2 weeks
                </option>
                <option>
                  2–4 weeks
                </option>
                <option>
                  More than a month
                </option>
                <option>
                  Not sure
                </option>
              </select>
            </div>
          </div>
          {" "}
          <div className="row2" data-t="project consultation">
            <div className="fw">
              <label htmlFor="budget">
                Budget
              </label>
              <select id="budget" name="budgetBand">
                <option value="">
                  Choose a range
                </option>
                <option>
                  Under KES 1 million
                </option>
                <option>
                  KES 1–5 million
                </option>
                <option>
                  KES 5–20 million
                </option>
                <option>
                  KES 20–50 million
                </option>
                <option>
                  Over KES 50 million
                </option>
                <option>
                  Not sure yet
                </option>
              </select>
            </div>
            <div className="fw">
              <label htmlFor="timeline">
                When do you want to start?
              </label>
              <select id="timeline" name="timeline">
                <option value="">
                  Choose a time
                </option>
                <option>
                  As soon as possible
                </option>
                <option>
                  Within 3 months
                </option>
                <option>
                  3–6 months
                </option>
                <option>
                  Later than 6 months
                </option>
                <option>
                  Just pricing for now
                </option>
              </select>
            </div>
          </div>
          {" "}
          <div className="fw">
            <label htmlFor="message" id="ml">
              Tell us about the project *
            </label>
            <textarea id="message" name="message" maxLength={3000} aria-describedby="mh" />
            <p className="help" id="mh">
              Size, what’s there now, and what you want at the end.
            </p>
          </div>
          {" "}
          <div className="fw" data-t="project consultation other">
            <label htmlFor="files">
              Attach drawings, BoQ or photos (optional)
            </label>
            {" "}
            <div className="fp" id="fp">
              <div className="fp-top">
                <input className="sr" id="files" name="files" type="file" multiple accept=".pdf,.jpg,.jpeg,.png,.webp" aria-describedby="fph" />
                {" "}
                <label className="btn outl fp-btn" htmlFor="files">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                    <path d="m21 11-8.5 8.5a5 5 0 0 1-7-7L14 4a3.5 3.5 0 0 1 5 5l-8.6 8.6a2 2 0 0 1-2.8-2.8L15 7.5"></path>
                  </svg>
                  Choose files
                </label>
                {" "}
                <p className="fp-hint" id="fph">
                  or drag and drop here. Up to 3 files, 10 MB each. PDF, JPG, PNG or WEBP.
                </p>
              </div>
              {" "}
              <ul className="fp-list" id="fl" aria-label="Attached files"></ul>
              {" "}
              <p className="sr" id="fstat" role="status" aria-live="polite"></p>
            </div>
          </div>
          {" "}
          <div className="chk">
            <input type="checkbox" id="consent" name="consent" />
            <label htmlFor="consent">
              {"I agree that Shena Works may use these details to respond to my enquiry, as described in the "}
              <Link href="/privacy" prefetch={false}>
                privacy notice
              </Link>
              . *
            </label>
          </div>
          {" "}
          <LiveFormTurnstile parityMode={parityMode} />
          <div>
            <button className="btn pri" type="submit" id="sb">
              Send enquiry
            </button>
          </div>
        </form>
        {" "}
        <aside className="cside" aria-labelledby="pt-h">
          <h2 className="h4" id="pt-h">
            Prefer to talk?
          </h2>
          {" "}
          <a className="btn sec" href={phoneHref}>
            {`Call ${phoneDisplay}`}
          </a>
          {" "}
          <a className="btn outl" href={whatsappHref} target="_blank" rel="noopener">
            WhatsApp us
          </a>
          {" "}
          <a className="em" href={`mailto:${email}`}>
            {email}
          </a>
          {" "}
          <hr />
          {" "}
          <h2 className="h4">
            Looking for something else?
          </h2>
          {" "}
          <div className="sp">
            <p>
              <strong>
                Hiring a machine?
              </strong>
              {" Excavators, graders, rollers and bulldozers, with our operators."}
            </p>
            <button type="button" className="lk" data-set-type="hire">
              {"Request a hire quote "}
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <path d="M4 12h16m-6-6 6 6-6 6"></path>
              </svg>
            </button>
          </div>
          {" "}
          <div className="sp">
            <p>
              <strong>
                Supplier, subcontractor or looking for work?
              </strong>
              {" Tell us who you are and what you offer."}
            </p>
            <button type="button" className="lk" data-set-type="other">
              {"Send us a message "}
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <path d="M4 12h16m-6-6 6 6-6 6"></path>
              </svg>
            </button>
          </div>
          {" "}
          <hr />
          {" "}
          <h2 className="h4">
            Offices
          </h2>
          {" "}
          {offices.map((office) => (
            <React.Fragment key={office.name}>
              <span className="lbl">
                {office.name}
              </span>
              <p className="sm">
                {office.description}
              </p>
            </React.Fragment>
          ))}
        </aside>
      </div>
    </main>
  )
}
