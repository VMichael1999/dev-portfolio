import { useTheme } from '@/hooks/useTheme'

interface HeaderProps {
  name: string
}

export function Header({ name }: HeaderProps) {
  const { theme, toggleTheme } = useTheme()
  const isDark = theme === 'dark'

  return (
    <header className="shell flex h-18 items-center justify-between">
      <span className="font-semibold">{name}</span>
      <button
        type="button"
        onClick={toggleTheme}
        aria-label={isDark ? 'Usar tema claro' : 'Usar tema oscuro'}
        className="-mr-3 grid size-11 cursor-pointer place-items-center rounded-full hover:bg-surface"
      >
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          {isDark ? (
            <>
              <circle cx="12" cy="12" r="4" />
              <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
            </>
          ) : (
            <path d="M20.5 14.5A8.5 8.5 0 0 1 9.5 3.5a8.5 8.5 0 1 0 11 11Z" />
          )}
        </svg>
      </button>
    </header>
  )
}
