import type { ProductVariant } from '../../types';

interface SizeSelectorProps {
  variants: ProductVariant[];
  selected: string;
  onChange: (value: string) => void;
}

export default function SizeSelector({ variants, selected, onChange }: SizeSelectorProps) {
  const sizes = variants.filter(v => v.variant_type === 'size');

  return (
    <div>
      <div className="flex items-center justify-between mb-3">
        <span className="arena-label">Size</span>
        <button className="text-body-sm text-arena-stone underline underline-offset-4 hover:text-arena-dark transition-colors">
          Size Guide
        </button>
      </div>
      <div className="flex flex-wrap gap-2">
        {sizes.map(size => (
          <button
            key={size.id}
            onClick={() => onChange(size.value)}
            className={`
              min-w-[48px] h-12 px-4 border text-body-sm font-medium transition-all duration-200
              ${
                selected === size.value
                  ? 'border-arena-dark bg-arena-dark text-arena-white'
                  : 'border-arena-beige text-arena-dark hover:border-arena-dark'
              }
            `}
          >
            {size.label}
          </button>
        ))}
      </div>
    </div>
  );
}
