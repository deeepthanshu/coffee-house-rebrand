// components/Layout.tsx
import Head from 'next/head'
import { ReactNode } from 'react'

type LayoutProps = {
  title?: string
  children: ReactNode
}

export default function Layout({ title, children }: LayoutProps) {
  return (
    <>
      <Head>
        <title>{title ? `${title} | Coffee House` : 'Coffee House'}</title>
        <meta name="description" content="Next generation coffee experience" />
        <link rel="icon" href="/favicon.ico" />
      </Head>
      <main className="min-h-screen bg-brand-cream">{children}</main>
    </>
  )
}
