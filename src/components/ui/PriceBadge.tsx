interface PriceBadgeProps {
  price: number;
  discount?: number;
  size?: 'sm' | 'md' | 'lg';
}

export default function PriceBadge({ price, discount, size = 'md' }: PriceBadgeProps) {
  const discountedPrice = discount ? price * (1 - discount / 100) : price;
  const hasDiscount = discount && discount > 0;

  const textSizes = {
    sm: 'text-body-sm',
    md: 'text-body-md',
    lg: 'text-heading-md',
  };

  return (
    <div className="flex items-center gap-2">
      <span className={`font-medium ${textSizes[size]} text-arena-dark`}>
        ${discountedPrice.toFixed(2)}
      </span>
      {hasDiscount && (
        <>
          <span className={`${textSizes[size]} text-arena-stone line-through`}>
            ${price.toFixed(2)}
          </span>
          <span className="text-caption bg-arena-rose/20 text-arena-rose px-2 py-0.5 font-medium">
            -{discount}%
          </span>
        </>
      )}
    </div>
  );
}
