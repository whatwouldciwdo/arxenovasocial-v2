export const NAVBAR_SOURCE_SHA256 = {
  "home": "a790f23488f9f8a7073aaeb9b53a09a61777abe72e9e60fa595c7031c361d288",
  "work": "46905bc2a4d2164577b2cfb672ea4a81ebef9c2b1556cccd21ec96b54406d84b"
} as const;

export const SHARED_NAVBAR = {
  "home": {
    "homeHref": "#",
    "aboutSoon": "(SOON)",
    "workClassName": "navbar_link w-inline-block",
    "workAriaCurrent": null,
    "servicesHref": "#services",
    "processHref": "#process",
    "brand": {
      "image": {
        "src": "/arxenovasocial-logo.webp",
        "alt": "Arxenova Social",
        "className": "navbar_home_svg",
        "style": {
          "height": "auto",
          "maxHeight": "42px",
          "width": "auto",
          "objectFit": "contain",
          "display": "block"
        }
      },
      "text": {
        "className": "navbar_brand_text",
        "style": {
          "fontWeight": "800",
          "fontSize": "16px",
          "letterSpacing": "0.12em",
          "textTransform": "uppercase",
          "marginLeft": "10px",
          "color": "inherit",
          "display": "inline-block",
          "verticalAlign": "middle"
        },
        "content": "ARXENOVASOCIAL"
      }
    }
  },
  "work": {
    "homeHref": "/",
    "aboutSoon": "",
    "workClassName": "navbar_link w-inline-block w--current",
    "workAriaCurrent": "page",
    "servicesHref": "/#services",
    "processHref": "/#process",
    "brand": {
      "image": {
        "src": "/arxenovasocial-logo.webp",
        "alt": "Arxenova Social",
        "className": "navbar_home_svg",
        "style": {
          "height": "auto",
          "maxHeight": "42px",
          "width": "auto",
          "objectFit": "contain",
          "display": "block"
        }
      },
      "text": {
        "className": "navbar_brand_text",
        "style": {
          "fontWeight": "800",
          "fontSize": "16px",
          "letterSpacing": "0.12em",
          "textTransform": "uppercase",
          "marginLeft": "10px",
          "color": "inherit",
          "display": "inline-block",
          "verticalAlign": "middle"
        },
        "content": "ARXENOVASOCIAL"
      }
    }
  }
} as const;

export type NavbarVariant = keyof typeof SHARED_NAVBAR;
