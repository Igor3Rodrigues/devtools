import { useState } from 'react'

export default function App() {
  const [dark, setDark] = useState(() => document.documentElement.classList.contains('dark'))
  function toggleTheme() {
    document.documentElement.classList.toggle('dark', !dark)
    setDark(!dark)
  }
  return <main className="mx-auto max-w-5xl p-8">
    <header className="flex items-center justify-between border-b border-zinc-300 pb-5 dark:border-zinc-800">
      <h1 className="text-2xl font-bold">DevTools</h1>
      <button className="rounded-lg border px-4 py-2" onClick={toggleTheme}>{dark ? 'Tema claro' : 'Tema escuro'}</button>
    </header>
    <section className="py-12"><p className="text-sm text-blue-500">Developer Toolkit</p><h2 className="mt-3 text-3xl font-bold">Seu ambiente de ferramentas</h2><p className="mt-3 opacity-70">Infraestrutura inicial. Ferramentas em desenvolvimento.</p></section>
  </main>
}
