import { Button } from './components/ui/Button'
import { Card } from './components/ui/Card'

export default function App() {
  return (
    <div className="min-h-screen bg-zinc-50 text-zinc-900 dark:bg-zinc-950 dark:text-zinc-100">
      <header className="border-b border-zinc-200 bg-white px-6 py-4 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
        <div className="mx-auto flex max-w-5xl items-center justify-between">
          <h1 className="text-xl font-bold tracking-tight">williamsSupply</h1>
          <nav className="flex gap-4 text-sm text-zinc-600 dark:text-zinc-400">
            <a href="#" className="hover:text-zinc-900 dark:hover:text-zinc-100">Home</a>
            <a href="#" className="hover:text-zinc-900 dark:hover:text-zinc-100">About</a>
            <a href="#" className="hover:text-zinc-900 dark:hover:text-zinc-100">Contact</a>
          </nav>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-6 py-12">
        <section className="mb-12 text-center">
          <h2 className="mb-3 text-4xl font-extrabold tracking-tight">Hello from williamsSupply</h2>
          <p className="mx-auto max-w-2xl text-lg text-zinc-600 dark:text-zinc-400">
            A React + TypeScript project scaffolded with Vite and Zustand.
            Ready for feature development.
          </p>
        </section>

        <section className="grid gap-6 md:grid-cols-3">
          <Card
            header={<span className="font-semibold">Getting Started</span>}
            body={
              <p className="text-sm text-zinc-600 dark:text-zinc-400">
                Run <code className="rounded bg-zinc-200 px-1 py-0.5 text-xs dark:bg-zinc-800">npm install</code>, then{' '}
                <code className="rounded bg-zinc-200 px-1 py-0.5 text-xs dark:bg-zinc-800">npm run dev</code> to start the dev server.
              </p>
            }
          />
          <Card
            header={<span className="font-semibold">State Management</span>}
            body={
              <p className="text-sm text-zinc-600 dark:text-zinc-400">
                Zustand stores live in <code className="rounded bg-zinc-200 px-1 py-0.5 text-xs dark:bg-zinc-800">src/stores/</code>. See{' '}
                <code className="rounded bg-zinc-200 px-1 py-0.5 text-xs dark:bg-zinc-800">counterStore.ts</code> for the pattern.
              </p>
            }
          />
          <Card
            header={<span className="font-semibold">UI Components</span>}
            body={
              <p className="text-sm text-zinc-600 dark:text-zinc-400">
                Reusable primitives in <code className="rounded bg-zinc-200 px-1 py-0.5 text-xs dark:bg-zinc-800">src/components/ui/</code>. Extend as needed.
              </p>
            }
          />
        </section>

        <section className="mt-12 flex justify-center gap-4">
          <Button variant="primary" size="lg">Get Started</Button>
          <Button variant="outline" size="lg">Learn More</Button>
        </section>
      </main>

      <footer className="border-t border-zinc-200 bg-white px-6 py-6 text-center text-sm text-zinc-500 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400">
        &copy; {new Date().getFullYear()} williamsSupply. All rights reserved.
      </footer>
    </div>
  )
}
