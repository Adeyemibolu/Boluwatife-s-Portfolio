export default function Header({theme, setTheme}) {
  return (
    <header className="container flex items-center justify-between py-6">
      <div>
        <h1 className="text-2xl font-bold">Adeyemi Boluwatife</h1>
        <p className="text-sm text-gray-400">Full-Stack Developer — Oyo State, Nigeria</p>
      </div>
      <div className="flex items-center space-x-4">
        <a href="/resume.docx" download className="panel px-4 py-2 text-sm">Download CV</a>
        <button onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')} className="panel px-4 py-2 text-sm">
          {theme === 'dark' ? 'Light' : 'Dark'} Mode
        </button>
      </div>
    </header>
  )
}
