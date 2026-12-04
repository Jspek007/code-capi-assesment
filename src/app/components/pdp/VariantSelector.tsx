"use client";

import { ColorOption, ProductVariant } from "@/src/types/commerce";
import { useState } from "react";
import { useCart } from "../../context/CartContext";

interface VariantSelectorProps {
  productId: string;
  productHandle: string;
  productTitle: string;
  colors: ColorOption[];
  sizes: string[];
  variants: ProductVariant[];
}

const getOptionValue = (
  variant: ProductVariant,
  optionName: string,
): string | undefined =>
  Object.entries(variant.selectedOptions).find(
    ([name]) => name.toLowerCase() === optionName,
  )?.[1];

const matchesOption = (
  variantValue: string | undefined,
  selectedValue: string,
): boolean => variantValue?.toLowerCase() === selectedValue.toLowerCase();

export const VariantSelector = ({
  productId,
  productHandle,
  productTitle,
  colors,
  sizes,
  variants,
}: VariantSelectorProps) => {
  const { addToCart } = useCart();
  const [selectedColor, setSelectedColor] = useState<string | null>(null);
  const [selectedSize, setSelectedSize] = useState<string | null>(null);
  const [isAdding, setIsAdding] = useState(false);
  const availableVariants = variants.filter(
    (variant) => variant.availableForSale,
  );

  const hasAvailableVariant = (color: string | null, size: string | null) =>
    availableVariants.some(
      (variant) =>
        (!color || matchesOption(getOptionValue(variant, "color"), color)) &&
        (!size || matchesOption(getOptionValue(variant, "size"), size)),
    );

  const availableColors = colors.filter((color) =>
    hasAvailableVariant(color.name, null),
  );
  const availableSizes = sizes.filter((size) =>
    hasAvailableVariant(null, size),
  );
  const selectedVariant = availableVariants.find(
    (variant) =>
      (!availableColors.length ||
        matchesOption(getOptionValue(variant, "color"), selectedColor ?? "")) &&
      (!availableSizes.length ||
        matchesOption(getOptionValue(variant, "size"), selectedSize ?? "")),
  );
  const canAddToCart =
    !!selectedVariant &&
    (!availableColors.length || selectedColor !== null) &&
    (!availableSizes.length || selectedSize !== null);

  const selectColor = (color: string) => {
    setSelectedColor(color);
    if (selectedSize && !hasAvailableVariant(color, selectedSize)) {
      setSelectedSize(null);
    }
  };

  const selectSize = (size: string) => {
    setSelectedSize(size);
    if (selectedColor && !hasAvailableVariant(selectedColor, size)) {
      setSelectedColor(null);
    }
  };

  return (
    <div className="flex flex-col gap-5">
      {availableColors.length > 0 && (
        <fieldset className="flex flex-col gap-2">
          <legend className="mb-2 text-sm font-medium text-ink">
            Color{selectedColor ? `: ${selectedColor}` : ""}
          </legend>
          <div className="flex flex-wrap gap-2">
            {availableColors.map((color) => {
              const isSelected = selectedColor === color.name;
              const isAvailable = hasAvailableVariant(color.name, selectedSize);

              return (
                <button
                  key={color.name}
                  type="button"
                  aria-label={`Select color ${color.name}`}
                  aria-pressed={isSelected}
                  disabled={!isAvailable}
                  onClick={() => selectColor(color.name)}
                  className={`flex items-center gap-2 rounded-md border px-3 py-2 text-sm cursor-pointer ${
                    isSelected
                      ? "border-ink-strong ring-1 ring-ink-strong"
                      : "border-border"
                  } ${
                    isAvailable
                      ? "text-ink hover:bg-surface-subtle"
                      : "cursor-not-allowed text-ink-disabled opacity-50"
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className="h-5 w-5 rounded-full border border-border"
                    style={{ backgroundColor: color.hex }}
                  />
                  {color.name}
                </button>
              );
            })}
          </div>
        </fieldset>
      )}

      {availableSizes.length > 0 && (
        <fieldset className="flex flex-col gap-2">
          <legend className="mb-2 text-sm font-medium text-ink">
            Size{selectedSize ? `: ${selectedSize}` : ""}
          </legend>
          <div className="flex flex-wrap gap-2">
            {availableSizes.map((size) => {
              const isSelected = selectedSize === size;
              const isAvailable = hasAvailableVariant(selectedColor, size);

              return (
                <button
                  key={size}
                  type="button"
                  aria-label={`Select size ${size}`}
                  aria-pressed={isSelected}
                  disabled={!isAvailable}
                  onClick={() => selectSize(size)}
                  className={`min-w-12 rounded-md border px-3 py-2 text-sm cursor-pointer ${
                    isSelected
                      ? "border-ink-strong bg-ink-strong text-on-brand hover:bg-ink-strong"
                      : "border-border text-ink"
                  } ${
                    isAvailable
                      ? isSelected
                        ? ""
                        : "hover:bg-surface-subtle"
                      : "cursor-not-allowed text-ink-disabled opacity-50"
                  }`}
                >
                  {size}
                </button>
              );
            })}
          </div>
        </fieldset>
      )}

      <button
        type="button"
        disabled={!canAddToCart || isAdding}
        onClick={async () => {
          if (!selectedVariant || isAdding) return;
          setIsAdding(true);
          await new Promise<void>((resolve) => window.setTimeout(resolve, 200));
          addToCart({
            productId,
            productHandle,
            productTitle,
            variantId: selectedVariant.id,
            variantTitle: selectedVariant.title,
            quantity: 1,
            price: selectedVariant.price,
            currencyCode: selectedVariant.currencyCode,
          });
          setIsAdding(false);
        }}
        className="flex min-h-11 items-center justify-center gap-2 rounded-md bg-brand px-4 py-2 text-on-brand hover:bg-brand-hover disabled:cursor-not-allowed disabled:opacity-50"
      >
        {isAdding && (
          <svg
            aria-hidden="true"
            className="h-4 w-4 animate-spin"
            viewBox="0 0 24 24"
            fill="none"
          >
            <circle
              className="opacity-25"
              cx="12"
              cy="12"
              r="10"
              stroke="currentColor"
              strokeWidth="4"
            />
            <path
              className="opacity-75"
              fill="currentColor"
              d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
            />
          </svg>
        )}
        {isAdding ? "Adding..." : "Add to Cart"}
      </button>
    </div>
  );
};
