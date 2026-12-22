import { useState } from 'react'
import { Check, LoaderCircle, MapPin } from 'lucide-react'
import { mapsLink } from '../lib/whatsapp'
import type { Coordinates } from '../types'

interface Props {
  location: string
  coords: Coordinates | null
  error?: string
  onLocationChange: (v: string) => void
  onCoordsChange: (c: Coordinates | null) => void
}

const messages: Record<number, string> = {
  1: 'Location permission was not given. Type your estate, street or landmark instead.',
  2: 'Your location could not be found. Type your estate, street or landmark instead.',
  3: 'Finding your location took too long. Try again, or type it instead.',
}

export function DeliveryLocationInput({
  location,
  coords,
  error,
  onLocationChange,
  onCoordsChange,
}: Props) {
  const [locating, setLocating] = useState(false)
  const [geoError, setGeoError] = useState('')

  const locate = () => {
    setGeoError('')
    if (!('geolocation' in navigator)) {
      setGeoError('This browser cannot share your location. Please type it instead.')
      return
    }
    setLocating(true)
    navigator.geolocation.getCurrentPosition(
      ({ coords: c }) => {
        setLocating(false)
        onCoordsChange({ lat: c.latitude, lng: c.longitude, accuracy: c.accuracy })
      },
      (e) => {
        setLocating(false)
        setGeoError(messages[e.code] ?? messages[2])
      },
      { enableHighAccuracy: true, timeout: 15000, maximumAge: 60000 },
    )
  }

  return (
    <div>
      <label htmlFor="location" className="mb-1.5 block font-bold">
        Delivery location
      </label>
      <input
        id="location"
        className="field"
        autoComplete="street-address"
        placeholder="Estate, town, street or landmark"
        value={location}
        maxLength={200}
        aria-invalid={!!error}
        aria-describedby={`${error ? 'location-error ' : ''}location-help`}
        onChange={(e) => onLocationChange(e.target.value)}
      />
      {error && (
        <p id="location-error" className="mt-1.5 text-sm font-semibold text-ember">
          {error}
        </p>
      )}

      {coords ? (
        <div className="mt-2 flex flex-wrap items-center gap-x-2 rounded-2xl bg-oat py-1 pr-2 pl-4 text-sm">
          <Check className="size-4.5 text-leaf" aria-hidden />
          <span className="font-bold">
            GPS pin added, ±{Math.max(1, Math.round(coords.accuracy)).toLocaleString()} m
          </span>
          <span className="ml-auto flex">
            <a
              href={mapsLink(coords)}
              target="_blank"
              rel="noopener noreferrer"
              className="flex min-h-11 items-center px-2 font-bold underline underline-offset-4"
            >
              Check
            </a>
            <button
              type="button"
              onClick={() => onCoordsChange(null)}
              className="min-h-11 px-2 font-bold underline underline-offset-4"
            >
              Remove
            </button>
          </span>
        </div>
      ) : (
        <button
          type="button"
          onClick={locate}
          disabled={locating}
          className="mt-2 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-2xl bg-oat px-4 font-bold transition hover:bg-sand active:scale-[0.99]"
        >
          {locating ? (
            <LoaderCircle className="size-5 animate-spin" aria-hidden />
          ) : (
            <MapPin className="size-5 text-ember" aria-hidden />
          )}
          {locating ? 'Finding your location' : 'Share My Location'}
        </button>
      )}
      <p role="status" className="text-sm font-semibold text-ember">
        {geoError && <span className="mt-1.5 block">{geoError}</span>}
      </p>
      <p id="location-help" className="mt-2 text-sm leading-relaxed text-bark">
        This adds a map pin of where you are now to your order. You can also send your current or
        live location yourself in the WhatsApp chat: tap attach, then Location.
      </p>
    </div>
  )
}
