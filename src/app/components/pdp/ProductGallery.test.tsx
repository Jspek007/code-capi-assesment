import { fireEvent, render } from "@testing-library/react";
import { ProductGallery } from "./ProductGallery";

describe("ProductGallery", () => {
  it("renders the product gallery with images", () => {
    const product = {
      featuredImage: { url: "/featured.jpg", altText: "Featured Image" },
      images: [
        { url: "/image1.jpg", altText: "Image 1" },
        { url: "/image2.jpg", altText: "Image 2" },
      ],
    } as Parameters<typeof ProductGallery>[0];

    const { getByAltText } = render(<ProductGallery {...product} />);

    getByAltText("Featured Image");
    getByAltText("Image 1");
    getByAltText("Image 2");
  });

  it("changes the active image when a thumbnail is clicked", () => {
    const product = {
      featuredImage: { url: "/featured.jpg", altText: "Featured Image" },
      images: [
        { url: "/image1.jpg", altText: "Image 1" },
        { url: "/image2.jpg", altText: "Image 2" },
      ],
    } as Parameters<typeof ProductGallery>[0];

    const { getByRole, getAllByAltText } = render(
      <ProductGallery {...product} />,
    );

    fireEvent.click(getByRole("button", { name: "Image 1" }));

    expect(getAllByAltText("Image 1")[0].getAttribute("src")).toContain(
      "image1.jpg",
    );
  });
});
