'use client'

import { useState, useEffect } from 'react'
import { Label } from '@/components/ui/label'
import { getSalespeople } from '@/app/actions/users'

interface PortfolioManagerSelectProps {
  value: string
  onChange: (value: string) => void
  required?: boolean
  label?: string
  placeholder?: string
  showLabel?: boolean
}

export function PortfolioManagerSelect({
  value,
  onChange,
  required = false,
  label = 'Portfolio Manager',
  placeholder = 'Select a Portfolio Manager',
  showLabel = true,
}: PortfolioManagerSelectProps) {
  const [salespeople, setSalespeople] = useState<Array<{ id: string; full_name: string }>>([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const fetchSalespeople = async () => {
      setIsLoading(true)
      setError(null)
      
      const result = await getSalespeople()
      
      if (result.success && result.data) {
        setSalespeople(result.data)
      } else {
        setError('Failed to load portfolio managers')
      }
      
      setIsLoading(false)
    }

    fetchSalespeople()
  }, [])

  return (
    <div className="space-y-2">
      {showLabel && (
        <Label htmlFor="portfolio-manager" className="text-sm text-foreground">
          {label} {!required && <span className="text-muted-foreground">(Optional)</span>}
        </Label>
      )}
      
      <select
        id="portfolio-manager"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        required={required}
        disabled={isLoading || salespeople.length === 0}
        className="w-full px-3 py-2 text-sm bg-card border border-border rounded-md text-foreground focus:outline-none focus:ring-2 focus:ring-accent disabled:opacity-50 disabled:cursor-not-allowed"
      >
        <option value="">
          {isLoading ? 'Loading...' : salespeople.length === 0 ? 'No portfolio managers available' : placeholder}
        </option>
        {salespeople.map((person) => (
          <option key={person.id} value={person.id}>
            {person.full_name}
          </option>
        ))}
      </select>

      {error && (
        <p className="text-xs text-red-600">{error}</p>
      )}
    </div>
  )
}
