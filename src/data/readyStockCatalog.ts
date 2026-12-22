import { productCatalog, type CatalogProduct } from './productCatalog';

export type ReadyStockCatalogProduct = CatalogProduct & {
  logoAvailable: boolean;
  sampleAvailable: boolean;
  availabilityNote: string;
};

// A product enters this programme only when its catalog MOQ is the confirmed
// 20-piece/20-set ready-stock route, unless its stock status is unverified.
// Actual colours and size mixes are confirmed with the buyer before an order.
export const readyStockCatalog: ReadyStockCatalogProduct[] = productCatalog
  .filter((product) => product.readyStock !== false && /^20 (sets|pcs)$/i.test(product.moq))
  .map((product) => ({
    ...product,
    logoAvailable: true,
    sampleAvailable: true,
    availabilityNote: 'Confirm current colours and size mix',
  }));
