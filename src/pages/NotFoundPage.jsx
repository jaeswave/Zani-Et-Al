import React from 'react'
import { Link } from 'react-router-dom'

export default function NotFoundPage() {
  return (
    <main className="pt-32 min-h-screen flex flex-col items-center justify-center px-6 text-center">
      <span className="display-heading text-[12rem] text-zinc-100 leading-none select-none">404</span>
      <h1 className="display-heading text-4xl text-zinc-950 -mt-8 mb-4">PAGE NOT FOUND</h1>
      <p className="text-zinc-400 font-body text-sm mb-8 max-w-xs">
        This page went on vacation. Let's get you back to something good.
      </p>
      <Link to="/" className="btn-coral text-xs tracking-[0.15em] uppercase px-8 py-4">
        <span>Back to Home</span>
      </Link>
    </main>
  )
}
