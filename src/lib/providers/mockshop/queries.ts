const PRODUCT_FIELDS = `
  id
  handle
  title
  description
  availableForSale
  featuredImage {
    url
    altText
  }
  images(first: 6) {
    nodes {
      url
      altText
    }
  }
  options {
    name
    values
  }
  variants(first: 25) {
    nodes {
      id
      title
      availableForSale
      price {
        amount
        currencyCode
      }
      selectedOptions {
        name
        value
      }
      image {
        url
        altText
      }
    }
  }
`;

export const GET_PRODUCT_QUERY = `
    query GetProducts($first: Int = 24) {
        products(first: $first) {
            nodes {
                ${PRODUCT_FIELDS}
            }
        }
    }
`;

export const GET_PRODUCT_BY_HANDLE_QUERY = `
    query GetProductByHandle($handle: String!) {
        product(handle: $handle) {
          descriptionHtml
          vendor
          productType
          tags
        ${PRODUCT_FIELDS}
        }
    }
`;
