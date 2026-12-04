import { fireEvent, render } from "@testing-library/react";
import { CartProvider } from "../../context/CartContext";
import { VariantSelector } from "./VariantSelector";

describe("VariantSelector", () => {
  const productId = "product-1";
  const productHandle = "product-handle";
  const productTitle = "Product Title";
  const colors = [
    { name: "Red", hex: "#FF0000" },
    { name: "Blue", hex: "#0000FF" },
  ];
  const sizes = ["S", "M", "L"];
  const variants = [
    {
      id: "variant-1",
      title: "Red / S",
      availableForSale: true,
      price: 10,
      currencyCode: "USD",
      selectedOptions: { color: "Red", size: "S" },
      image: null,
    },
    {
      id: "variant-2",
      title: "Blue / M",
      availableForSale: true,
      price: 10,
      currencyCode: "USD",
      selectedOptions: { color: "Blue", size: "M" },
      image: null,
    },
  ];

  const mountVariantSelector = () =>
    render(
      <CartProvider>
        <VariantSelector
          productId={productId}
          productHandle={productHandle}
          productTitle={productTitle}
          colors={colors}
          sizes={sizes}
          variants={variants}
        />
      </CartProvider>,
    );

  it("renders the variant selector with available colors and sizes", () => {
    const { getByText } = mountVariantSelector();

    getByText("Red");
    getByText("Blue");
    getByText("S");
    getByText("M");
  });

  it("disables unavailable sizes based on selected color", () => {
    const { getByRole } = mountVariantSelector();
    fireEvent.click(getByRole("button", { name: "Select color Red" }));

    const sizeMButton = getByRole("button", { name: "Select size M" });
    expect((sizeMButton as HTMLButtonElement).disabled).toBe(true);
  });

  it("disables unavailable colors based on selected size", () => {
    const { getByRole } = mountVariantSelector();
    fireEvent.click(getByRole("button", { name: "Select size M" }));

    const colorRedButton = getByRole("button", { name: "Select color Red" });
    expect((colorRedButton as HTMLButtonElement).disabled).toBe(true);
  });

  it("enables the Add to Cart button when a valid variant is selected", () => {
    const { getByRole } = mountVariantSelector();
    fireEvent.click(getByRole("button", { name: "Select color Red" }));
    fireEvent.click(getByRole("button", { name: "Select size S" }));

    const addToCartButton = getByRole("button", { name: "Add to Cart" });
    expect((addToCartButton as HTMLButtonElement).disabled).toBe(false);
  });

  it("keeps the selected size background on hover", () => {
    const { getByRole } = mountVariantSelector();
    fireEvent.click(getByRole("button", { name: "Select color Red" }));
    fireEvent.click(getByRole("button", { name: "Select size S" }));

    const selectedSizeButton = getByRole("button", { name: "Select size S" });
    expect(selectedSizeButton.className).toContain("hover:bg-ink-strong");
    expect(selectedSizeButton.className).not.toContain(
      "hover:bg-surface-subtle",
    );
  });
});
