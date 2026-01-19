interface VehicleFeaturesProps {
  features: string[]
}

export function VehicleFeatures({ features }: VehicleFeaturesProps) {
  return (
    <div className="space-y-6">
      <h3 className="font-serif text-2xl text-foreground">Key Features</h3>
      <ul className="grid sm:grid-cols-2 gap-3">
        {features.map((feature, index) => (
          <li key={index} className="flex items-start gap-3">
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              className="text-accent mt-0.5 flex-shrink-0"
            >
              <polyline points="20 6 9 17 4 12" />
            </svg>
            <span className="text-sm text-foreground">{feature}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}
