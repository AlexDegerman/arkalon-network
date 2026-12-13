import { Header } from '@/components/layout/Header'
import { AppDirectory } from '@/components/directory/AppDirectory'

export default function HomePage() {
  return (
    <main
      className="mx-auto w-full max-w-6xl px-4 pt-3 pb-8 sm:pt-5 min-h-screen flex flex-col"
      id="applications"
    >
      <Header />
      <AppDirectory />
    </main>
  )
}