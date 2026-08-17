import { useState, useEffect, useCallback } from 'react'

export interface SearchSuggestion {
  id: string
  name: string
  type: 'state' | 'city' | 'lga' | 'district' | 'estate' | 'neighborhood' | 'landmark' | 'street'
  city: string
  state: string
  livabilityScore?: number
  verified?: boolean
}

const MOCK_DATASET: SearchSuggestion[] = [
  // Lagos — Neighborhoods
  { id: 'yaba', name: 'Yaba', type: 'neighborhood', city: 'Lagos', state: 'Lagos', livabilityScore: 88, verified: true },
  { id: 'vi', name: 'Victoria Island', type: 'neighborhood', city: 'Lagos', state: 'Lagos', livabilityScore: 94, verified: true },
  { id: 'ikeja-gra', name: 'Ikeja GRA', type: 'neighborhood', city: 'Lagos', state: 'Lagos', livabilityScore: 91, verified: true },
  { id: 'lekki-1', name: 'Lekki Phase 1', type: 'neighborhood', city: 'Lagos', state: 'Lagos', livabilityScore: 86, verified: true },
  { id: 'ikoyi', name: 'Ikoyi', type: 'neighborhood', city: 'Lagos', state: 'Lagos', livabilityScore: 95, verified: true },
  { id: 'surulere', name: 'Surulere', type: 'neighborhood', city: 'Lagos', state: 'Lagos', livabilityScore: 76, verified: true },
  { id: 'agege', name: 'Agege', type: 'neighborhood', city: 'Lagos', state: 'Lagos', livabilityScore: 62, verified: false },
  { id: 'apapa', name: 'Apapa', type: 'neighborhood', city: 'Lagos', state: 'Lagos', livabilityScore: 71, verified: true },
  { id: 'ajah', name: 'Ajah', type: 'neighborhood', city: 'Lagos', state: 'Lagos', livabilityScore: 79, verified: true },
  { id: 'gbagada', name: 'Gbagada', type: 'neighborhood', city: 'Lagos', state: 'Lagos', livabilityScore: 82, verified: true },
  { id: 'maryland', name: 'Maryland', type: 'neighborhood', city: 'Lagos', state: 'Lagos', livabilityScore: 80, verified: true },
  { id: 'mushin', name: 'Mushin', type: 'neighborhood', city: 'Lagos', state: 'Lagos', livabilityScore: 59, verified: false },
  { id: 'oshodi', name: 'Oshodi', type: 'neighborhood', city: 'Lagos', state: 'Lagos', livabilityScore: 65, verified: false },
  { id: 'ojodu-berger', name: 'Ojodu Berger', type: 'neighborhood', city: 'Lagos', state: 'Lagos', livabilityScore: 74, verified: true },
  // Abuja
  { id: 'maitama', name: 'Maitama', type: 'neighborhood', city: 'Abuja', state: 'FCT', livabilityScore: 93, verified: true },
  { id: 'asokoro', name: 'Asokoro', type: 'neighborhood', city: 'Abuja', state: 'FCT', livabilityScore: 90, verified: true },
  { id: 'garki', name: 'Garki', type: 'neighborhood', city: 'Abuja', state: 'FCT', livabilityScore: 85, verified: true },
  { id: 'wuse-2', name: 'Wuse 2', type: 'neighborhood', city: 'Abuja', state: 'FCT', livabilityScore: 88, verified: true },
  { id: 'kubwa', name: 'Kubwa', type: 'neighborhood', city: 'Abuja', state: 'FCT', livabilityScore: 72, verified: true },
  // Port Harcourt
  { id: 'old-gra-ph', name: 'Old GRA', type: 'neighborhood', city: 'Port Harcourt', state: 'Rivers', livabilityScore: 84, verified: true },
  { id: 'new-gra-ph', name: 'New GRA', type: 'neighborhood', city: 'Port Harcourt', state: 'Rivers', livabilityScore: 87, verified: true },
  { id: 'rumuola', name: 'Rumuola', type: 'neighborhood', city: 'Port Harcourt', state: 'Rivers', livabilityScore: 75, verified: false },
  // Ibadan
  { id: 'bodija', name: 'Bodija', type: 'neighborhood', city: 'Ibadan', state: 'Oyo', livabilityScore: 78, verified: true },
  { id: 'ring-road', name: 'Ring Road', type: 'neighborhood', city: 'Ibadan', state: 'Oyo', livabilityScore: 72, verified: false },
  // LGAs
  { id: 'eti-osa', name: 'Eti-Osa LGA', type: 'lga', city: 'Lagos', state: 'Lagos', verified: true },
  { id: 'ikeja-lga', name: 'Ikeja LGA', type: 'lga', city: 'Lagos', state: 'Lagos', verified: true },
  { id: 'amuwo-odofin', name: 'Amuwo Odofin', type: 'lga', city: 'Lagos', state: 'Lagos', verified: true },
  // Estates
  { id: 'chevron-estate', name: 'Chevron Drive Estate', type: 'estate', city: 'Lagos', state: 'Lagos', livabilityScore: 89, verified: true },
  { id: 'lekki-gardens', name: 'Lekki Gardens', type: 'estate', city: 'Lagos', state: 'Lagos', livabilityScore: 84, verified: true },
  // Landmarks
  { id: 'unilag', name: 'University of Lagos', type: 'landmark', city: 'Lagos', state: 'Lagos', verified: true },
  { id: 'tbs', name: 'Tafawa Balewa Square', type: 'landmark', city: 'Lagos', state: 'Lagos', verified: true },
  // Cities
  { id: 'city-lagos', name: 'Lagos', type: 'city', city: 'Lagos', state: 'Lagos', verified: true },
  { id: 'city-abuja', name: 'Abuja', type: 'city', city: 'Abuja', state: 'FCT', verified: true },
  { id: 'city-ph', name: 'Port Harcourt', type: 'city', city: 'Port Harcourt', state: 'Rivers', verified: true },
  { id: 'city-ibadan', name: 'Ibadan', type: 'city', city: 'Ibadan', state: 'Oyo', verified: true },
  { id: 'city-kano', name: 'Kano', type: 'city', city: 'Kano', state: 'Kano', verified: false },
]

const TYPE_LABELS: Record<SearchSuggestion['type'], string> = {
  state:        'State',
  city:         'City',
  lga:          'LGA',
  district:     'District',
  estate:       'Estate',
  neighborhood: 'Neighborhood',
  landmark:     'Landmark',
  street:       'Street',
}

export { TYPE_LABELS }

function useDebounce<T>(value: T, delay: number): T {
  const [debounced, setDebounced] = useState<T>(value)
  useEffect(() => {
    const timer = setTimeout(() => setDebounced(value), delay)
    return () => clearTimeout(timer)
  }, [value, delay])
  return debounced
}

export function useSearchAutocomplete(minChars = 2) {
  const [query, setQuery] = useState('')
  const [results, setResults] = useState<SearchSuggestion[]>([])
  const [isOpen, setIsOpen] = useState(false)

  const debouncedQuery = useDebounce(query, 280)

  // Search logic moved directly into effect to avoid setState-in-effect lint error
  useEffect(() => {
    const id = requestAnimationFrame(() => {
      const q = debouncedQuery
      if (q.trim().length < minChars) {
        setResults([])
        setIsOpen(false)
        return
      }
      const normalized = q.toLowerCase().trim()
      const matched = MOCK_DATASET.filter(
        (item) =>
          item.name.toLowerCase().includes(normalized) ||
          item.city.toLowerCase().includes(normalized) ||
          item.state.toLowerCase().includes(normalized)
      ).slice(0, 8)

      setResults(matched)
      setIsOpen(matched.length > 0)
    })
    return () => cancelAnimationFrame(id)
  }, [debouncedQuery, minChars])

  const clear = useCallback(() => {
    setQuery('')
    setResults([])
    setIsOpen(false)
  }, [])

  const close = useCallback(() => setIsOpen(false), [])

  return { query, setQuery, results, isOpen, close, clear }
}
