import { Check } from 'lucide-react';
import type { ProductVariant } from '../../types';

interface ColorSelectorProps {
  variants: ProductVariant[];
  selected: string;
  onChange: (value: string) => void;
}

export default function ColorSelector({ variants, selected, onChange }: ColorSelectorProps) {
  const colors = variants.filter(v => v.variant_type === 'color');

  return (
    <div>
      <div className="mb-3">
        <span className="arena-label">
          Color — {colors.find(c => c.value === selected)?.label ?? ''}
        </span>
      </div>
      <div className="flex flex-wrap gap-3">
        {colors.map(color => (
          <button
            key={color.id}
            onClick={() => onChange(color.value)}
            title={color.label}
            className={`
              w-10 h-10 rounded-full border-2 transition-all duration-200
              flex items-center justify-center
              ${
                selected === color.value
                  ? 'border-arena-dark scale-110'
                  : 'border-transparent hover:border-arena-stone'
              }
            `}
          >
            <span
              className="w-7 h-7 rounded-full block"
              style={{ backgroundColor: color.value }}
            />
            {selected === color.value && (
              <Check
                size={12}
                className="absolute"
                style={{
                  color: isLightColor(color.value) ? '#1a1a1a' : '#faf8f5',
                }}
              />
            )}
          </button>
        ))}
      </div>
    </div>
  );
}

function isLightColor(hex: string): boolean {
  const r = parseInt(hex.slice(1, 3), 16);
  const g = parseInt(hex.slice(3, 5), 16);
  const b = parseInt(hex.slice(5, 7), 16);
  return (r * 299 + g * 587 + b * 114) / 1000 > 155;
}
