interface Specification {
  label: string
  value: string
}

interface VehicleSpecificationsProps {
  specs: Specification[]
}

export function VehicleSpecifications({ specs }: VehicleSpecificationsProps) {
  return (
    <div className="space-y-6">
      <h3 className="font-serif text-2xl text-foreground">Specifications</h3>
      <div className="grid sm:grid-cols-2 gap-x-8 gap-y-4">
        {specs.map((spec, index) => (
          <div key={index} className="flex items-center justify-between py-3 border-b border-border">
            <span className="text-sm text-muted-foreground">{spec.label}</span>
            <span className="text-sm font-medium text-foreground">{spec.value}</span>
          </div>
        ))}
      </div>
    </div>
  )
}
