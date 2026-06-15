export const siteConfig = {
  name: 'Vijana Real Estate',
  nameShort: 'Vijana',
  phonePrimary: '+255 675 200 300',
  phoneSecondary: '+255 789 200 100',
  whatsappNumber: '255675200300',
  whatsappLink: 'https://wa.me/255675200300',
  email: '[email protected]',
  address: 'Tegeta Azania, Chief House, Ground Floor, Dar es Salaam, Tanzania',
  instagram: 'https://www.instagram.com/vijana_realestate/',
  mapEmbedQuery: 'Tegeta Azania Chief House Dar es Salaam Tanzania',
  mapsLink:
    'https://maps.apple.com/?address=Bagamoyo%20Road,%20Tanzania&ll=-6.663262,39.185345&q=Dropped%20Pin&t=m',
};

export function whatsappLinkWithMessage(message: string) {
  return `${siteConfig.whatsappLink}?text=${encodeURIComponent(message)}`;
}
