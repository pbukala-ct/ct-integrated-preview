/**
 * @type {import('@commercetools-frontend/application-config').ConfigOptionsForCustomView}
 */
const config = {
  name: 'Integrated Preview',
  cloudIdentifier: '${env:CLOUD_IDENTIFIER}',
  env: {
    development: {
      initialProjectKey: '${env:INITIAL_PROJECT_KEY}',
      // hostUriPath: "/tech-sales-good-store/products/436d387a-96ef-47d5-abe1-c5148cdff581/variants/1/images"
      hostUriPath:
        "/pb-demo-jan26/products/05aa24f8-f997-49f4-9024-43ecd8e6fe08",
      // hostUriPath: "/tech-sales-good-store/categories/474897c7-515f-4642-87bf-2166eaaf1aa5/general"
      // hostUriPath: "/tech-sales-manufacturing-store/products/83ba91ce-e9c4-4714-a698-bd9ceb207962"
    },
    production: {
      customViewId: '${env:CUSTOM_VIEW_ID}',
      url: '${env:APPLICATION_URL}',
    },
  },
  headers: {
    csp: {
      'connect-src': ['${env:PREVIEW_CSP}'],
      'frame-src': ['${env:PREVIEW_CSP}'],
    },
  },
  additionalEnv: {
    previewHosts: '${env:PREVIEW_HOSTS}',
  },
  oAuthScopes: {
    view: ['view_products', 'view_categories'],
  },
  type: 'CustomPanel',
  typeSettings: {
    size: 'LARGE',
  },
  locators: [
    'products.product_details.general',
    'products.product_details.variants',
    'products.product_details.search',
    'products.product_details.selections',
    'products.product_variant_details.general',
    'products.product_variant_details.images',
    'products.product_variant_details.prices',
    'products.product_variant_details.inventory',
    'categories.category_details.general',
    'categories.category_details.products',
    'categories.category_details.external_search',
    'categories.category_products.manage_storefront_order',
  ],
};

export default config;
