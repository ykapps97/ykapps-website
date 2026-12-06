/* Live store URLs. An empty value leaves that download button hidden. */
window.YK_SITE_CONFIG = Object.freeze({
  apps: Object.freeze({
    fontly: Object.freeze({ appStoreUrl: 'https://apps.apple.com/app/id6808726720', googlePlayUrl: 'https://play.google.com/store/apps/details?id=ykapps.ist.fontly' }),
    loveloop: Object.freeze({ appStoreUrl: 'https://apps.apple.com/app/id6811555270' }),
    // Empty until Mihrab is live: then 'https://apps.apple.com/app/id6842260449'.
    mihrab: Object.freeze({ appStoreUrl: '' }),
    // Empty until TypeSwap is live: then 'https://apps.apple.com/app/id6843358859'.
    typeswap: Object.freeze({ appStoreUrl: '' }),
    // App Store empty until Sapore is live there: then 'https://apps.apple.com/app/id6843552923'.
    sapore: Object.freeze({ appStoreUrl: '', googlePlayUrl: 'https://play.google.com/store/apps/details?id=ykapps.ist.sapore' })
  })
});
