/**********************************************************\
 * Automatically produced by CA code generator            *
 *                                                        *
 * IMPORTANT NOTE:                                        *
 *                                                        *
 * Auto generated file. This file CAN be modified by you  *
 * Only in the custom zone.                               *
\**********************************************************/
/* #begin-template web-applications/caep-v6/src/app/themes/app.theme.ejs */
// @c4-id: 08187148-a2fc-d37f-f2ea-005c29b1865d (web-application)
import { Preset } from "@openng/optimus-ui-themes/types";
// <custom:imports>
// </custom:imports>
/**
 * Caep theme
 */
export const AppTheme: Preset = {
  // <custom:themeCustomization>
  semantic: {},
  components: {
    breadcrumb: {
      root: {
        gap: '0'
      }
    },
    panelmenu: {
      item: {
        color: 'light-dark(var(--caep-primary), var(--caep-white))'
      }
    }
  },
  extend: {
    shell: {
      sidebar: {
        padding: '0'
      },
      main: {
        padding: '0'
      }
    },
    colorScheme: {
      shell: {
        sidebar: {
          text: {
            color: 'var(--caep-primary)'
          },
          background: {
            image:
              "url('/assets/images/sidebar-background.png'), linear-gradient(180deg, var(--caep-primary) 0%, #d9e4e4 20%)"
          }
        },
        topbar: {
          text: {
            color: 'var(--caep-primary)'
          }
        },
        main: {
          background: {
            image:
              "linear-gradient(180deg, rgba(255, 255, 255, 0.8) 0%, rgba(217, 228, 228, 0.6) 100%), url('/assets/images/background_waves_silver.jpg')"
          }
        },
        content: {
          toolbar: {
            background: {
              color: 'transparent'
            }
          }
        }
      },
      dark: {
        shell: {
          sidebar: {
            background: {
              image:
                "url('/assets/images/sidebar-background.png'), linear-gradient(180deg, var(--caep-primary) 0%, #141930 20%)"
            }
          },
          topbar: {
            text: {
              color: 'var(--caep-primary)'
            }
          },
          main: {
            background: {
              image: "url('/assets/images/background_waves_dark.jpg')"
            }
          },
          content: {
            toolbar: {
              background: {
                color: 'transparent'
              }
            }
          }
        }
      }
    }
  }
  // </custom:themeCustomization>
};
// <custom:themes>
// </custom:themes>
