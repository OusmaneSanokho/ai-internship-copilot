export default function Footer() {
  return (
    <footer className="relative px-4 py-12">
      <div
        className="absolute top-0 left-0 h-px w-full"
        style={{ background: 'linear-gradient(90deg, transparent, rgba(99, 102, 241, 0.4), transparent)' }}
      />

      <div className="flex flex-col items-center justify-center gap-3 text-center w-full">
        <p className="text-sm font-medium text-zinc-400">
          AI Internship Copilot
        </p>

        <a
          href="https://github.com/OusmaneSanokho/ai-internship-copilot"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-1.5 text-xs text-zinc-600 transition-colors hover:text-zinc-400"
        >
          <svg className="h-3.5 w-3.5" fill="currentColor" viewBox="0 0 24 24">
            <path d="M12 0C5.37 0 0 5.37 0 12c0 5.3 3.438 9.8 8.205 11.385.6.11.82-.26.82-.577 0-.285-.01-1.04-.015-2.04-3.338.725-4.042-1.61-4.042-1.61-.546-1.386-1.332-1.756-1.332-1.756-1.089-.744.083-.729.083-.729 1.205.084 1.838 1.237 1.838 1.237 1.07 1.834 2.807 1.304 3.492.997.108-.775.42-1.305.762-1.605-2.665-.303-5.466-1.332-5.466-5.93 0-1.31.468-2.38 1.235-3.22-.123-.303-.535-1.523.117-3.176 0 0 1.008-.322 3.3 1.23a11.5 11.5 0 013.003-.404c1.02.005 2.047.138 3.003.404 2.29-1.552 3.297-1.23 3.297-1.23.653 1.653.24 2.873.118 3.176.77.84 1.233 1.91 1.233 3.22 0 4.61-2.804 5.624-5.478 5.92.432.372.816 1.103.816 2.222 0 1.604-.015 2.897-.015 3.293 0 .32.216.694.825.576C20.565 21.795 24 17.295 24 12c0-6.63-5.37-12-12-12z" />
          </svg>
          github.com/OusmaneSanokho/ai-internship-copilot
        </a>

        <p className="text-xs text-zinc-600">
          Built with Next.js • Claude API • Vercel
        </p>
        <p className="text-xs text-zinc-700">
          © 2026
        </p>
      </div>
    </footer>
  )
}
