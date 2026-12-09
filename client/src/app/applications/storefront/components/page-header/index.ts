/**********************************************************\
 * Automatically produced by CA code generator            *
 *                                                        *
 * IMPORTANT NOTE:                                        *
 *                                                        *
 * Auto generated file. This file CAN be modified by you. *
\**********************************************************/
/* #begin-template web-applications/caep-v6/src/app/applications/components/page-header/page-header-index.ejs */
// @c4-id: 5b4fd28e-bd71-0b5a-c16e-81b3eca978ee (application)
/**
 * Page Header Component and Service
 *
 * A flexible and reactive page header component for Storefront applications.
 *
 * @example Import in your component
 * import { PageHeaderComponent } from './components/page-header/page-header.component';
 * import { PageHeaderService } from './services/page-header.service';
 *
 * @example Use in template
 * <eshop-page-header />
 *
 * @example Configure from component
 * export class MyComponent {
 *   private pageHeader = inject(PageHeaderService);
 *
 *   ngOnInit() {
 *     this.pageHeader.setHeaderConfig({
 *       title: 'My Page',
 *       subtitle: 'Page description',
 *       showBreadcrumb: true
 *     });
 *   }
 * }
 */
// Component export
export { PageHeaderComponent } from './page-header.component';
// Service export
export { PageHeaderService } from '../../services/page-header.service';
// Type exports (using 'export type' for isolatedModules compatibility)
export type { PageHeaderConfig, PageHeaderAction } from '../../services/page-header.service';
