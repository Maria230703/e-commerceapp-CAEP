/**********************************************************\
 * Automatically produced by CA code generator            *
 *                                                        *
 * IMPORTANT NOTE:                                        *
 *                                                        *
 * Auto generated file. This file CAN be modified by you  *
 * Only in the custom zone.                               *
\**********************************************************/
/* #begin-template web-applications/caep-v6/src/app/models/enum.ejs */
// @c4-id: 3cdee339-c8f5-76ce-ba92-daf14ff67c57 (enum)
import { defineEnum } from '@caep/common';
/**
 * The values of ProductCategory.
 */
export enum ProductCategory {
  /**
   * Arredo
   */
  Arredo,
  /**
   * Oggettistica
   */
  Oggettistica,
  /**
   * Cornici
   */
  Cornici,
}
/**
 * Descriptor of ProductCategory: every representation its members take across the stack.
 */
export const ProductCategoryEnum = defineEnum(ProductCategory, {
  name: 'ProductCategory',
  members: [
    { key: 'Arredo', value: 0, graphQL: 'ARREDO', i18nKey: 'enums.ProductCategory.Arredo' },
    { key: 'Oggettistica', value: 1, graphQL: 'OGGETTISTICA', i18nKey: 'enums.ProductCategory.Oggettistica' },
    { key: 'Cornici', value: 2, graphQL: 'CORNICI', i18nKey: 'enums.ProductCategory.Cornici' },
  ]
});
