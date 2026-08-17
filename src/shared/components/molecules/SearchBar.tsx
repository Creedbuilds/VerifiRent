import React, { useRef, useEffect } from 'react'
import { Search, MapPin, X, CheckCircle2 } from 'lucide-react'
import { useSearchAutocomplete, TYPE_LABELS } from '../../hooks/useSearchAutocomplete'

interface SearchBarProps {
  placeholder?: string
  size?: 'md' | 'lg'
  onSelect?: (name: string) => void
  className?: string
  autoFocus?: boolean
}

const scoreColor = (score: number) => {
  if (score >= 85) return 'text-[var(--accent-primary)]'
  if (score >= 70) return 'text-[var(--warning-400)]'
  return 'text-[var(--danger-400)]'
}

export const SearchBar: React.FC<SearchBarProps> = ({
  placeholder = 'Search neighborhood, city, estate, LGA, or landmark...',
  size = 'lg',
  onSelect,
  className = '',
  autoFocus = false,
}) => {
  const { query, setQuery, results, isOpen, close, clear } = useSearchAutocomplete(2)
  const containerRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)
  const [activeIndex, setActiveIndex] = React.useState(-1)

  // Close on outside click
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        close()
      }
    }
    document.addEventListener('mousedown', handler)
    return () => document.removeEventListener('mousedown', handler)
  }, [close])

  // Reset active index when results change
  useEffect(() => {
    const id = requestAnimationFrame(() => setActiveIndex(-1))
    return () => cancelAnimationFrame(id)
  }, [results])

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (!isOpen) return
    if (e.key === 'ArrowDown') {
      e.preventDefault()
      setActiveIndex((i) => Math.min(i + 1, results.length - 1))
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      setActiveIndex((i) => Math.max(i - 1, -1))
    } else if (e.key === 'Enter' && activeIndex >= 0) {
      e.preventDefault()
      handleSelect(results[activeIndex].name)
    } else if (e.key === 'Escape') {
      close()
      inputRef.current?.blur()
    }
  }

  const handleSelect = (name: string) => {
    setQuery(name)
    close()
    onSelect?.(name)
  }

  const heightClass = size === 'lg' ? 'h-14' : 'h-11'
  const textClass = size === 'lg' ? 'text-base' : 'text-sm'
  const iconClass = size === 'lg' ? 'w-5 h-5' : 'w-4 h-4'
  const paddingClass = size === 'lg' ? 'pl-13 pr-13' : 'pl-11 pr-10'

  return (
    <div ref={containerRef} className={`relative w-full ${className}`} role="combobox" aria-expanded={isOpen} aria-haspopup="listbox">
      {/* Search Input Container */}
      <div
        className={[
          'relative flex items-center w-full rounded-2xl border',
          'bg-[var(--bg-card)] transition-all duration-200',
          isOpen
            ? 'border-[var(--accent-primary)]/40 shadow-[0_0_0_4px_rgba(59,130,246,0.15)]'
            : 'border-[var(--border-muted)] hover:border-[var(--accent-primary)]',
          heightClass,
        ].join(' ')}
      >
        <Search
          className={`absolute left-4 ${iconClass} text-[var(--accent-primary)] pointer-events-none shrink-0`}
          aria-hidden="true"
        />
        <input
          ref={inputRef}
          type="text"
          role="searchbox"
          aria-label="Search neighborhood or location"
          aria-autocomplete="list"
          aria-controls="search-listbox"
          aria-activedescendant={activeIndex >= 0 ? `result-${results[activeIndex]?.id}` : undefined}
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder={placeholder}
          autoFocus={autoFocus}
          className={[
            'w-full bg-transparent text-[var(--text-primary)] placeholder:text-[var(--text-secondary)] outline-none font-medium',
            textClass,
            paddingClass,
          ].join(' ')}
        />
        {query.length > 0 && (
          <button
            type="button"
            onClick={clear}
            aria-label="Clear search"
            className={`absolute right-14 text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors cursor-pointer`}
          >
            <X className={iconClass} />
          </button>
        )}
        <button
          type="button"
          aria-label="Search"
          onClick={() => onSelect?.(query)}
          className={[
            'absolute right-2 flex items-center justify-center',
            'bg-[var(--accent-primary)] hover:bg-[var(--accent-secondary)] text-white font-semibold',
            'rounded-xl transition-all duration-150 cursor-pointer shrink-0',
            size === 'lg' ? 'h-10 px-4 text-sm' : 'h-8 px-3 text-xs',
          ].join(' ')}
        >
          Search
        </button>
      </div>

      {/* Dropdown Results */}
      {isOpen && results.length > 0 && (
        <ul
          id="search-listbox"
          role="listbox"
          aria-label="Search suggestions"
          className={[
            'absolute top-full left-0 right-0 z-50 mt-2',
            'bg-[var(--bg-card)] border border-[var(--border-muted)] rounded-2xl shadow-[0_16px_48px_rgba(0,0,0,0.08)]',
            'overflow-hidden py-2 max-h-[340px] overflow-y-auto',
          ].join(' ')}
        >
          {results.map((result, idx) => (
            <li
              key={result.id}
              id={`result-${result.id}`}
              role="option"
              aria-selected={activeIndex === idx}
              onMouseEnter={() => setActiveIndex(idx)}
              onMouseLeave={() => setActiveIndex(-1)}
              onClick={() => handleSelect(result.name)}
              className={[
                'flex items-center justify-between px-4 py-3 cursor-pointer transition-colors',
                activeIndex === idx ? 'bg-[var(--accent-primary)]/10' : 'hover:bg-[var(--bg-surface)]',
              ].join(' ')}
            >
              <div className="flex items-center gap-3 min-w-0">
                <div className="p-1.5 rounded-lg bg-[var(--accent-primary)]/10 border border-[var(--accent-primary)]/20 shrink-0">
                  <MapPin className="w-3.5 h-3.5 text-[var(--accent-primary)]" />
                </div>
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-semibold text-[var(--text-primary)] truncate">{result.name}</span>
                    {result.verified && (
                      <CheckCircle2 className="w-3.5 h-3.5 text-[var(--accent-primary)] shrink-0" aria-label="Verified" />
                    )}
                  </div>
                  <div className="text-xs text-[var(--text-secondary)] mt-0.5">
                    <span className="capitalize bg-[var(--bg-surface)] px-1.5 py-0.5 rounded text-[10px] font-mono mr-1.5 text-[var(--text-secondary)]">
                      {TYPE_LABELS[result.type]}
                    </span>
                    {result.city}{result.city !== result.state ? `, ${result.state}` : ''}
                  </div>
                </div>
              </div>
              {result.livabilityScore !== undefined && (
                <span className={`text-sm font-bold font-mono shrink-0 ml-4 ${scoreColor(result.livabilityScore)}`}>
                  {result.livabilityScore}
                  <span className="text-[var(--text-muted)] font-normal text-[10px]">/100</span>
                </span>
              )}
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
