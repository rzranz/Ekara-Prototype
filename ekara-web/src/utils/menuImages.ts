export function getMenuPhoto(id: string, category: string): string {
  if (id === 'iced-golden-eagle' || id === 'bundle-golden-eagle-roti-bakar') {
    return '/images/ekara-drink.jpg';
  }
  switch (category) {
    case 'Es Kopi Susu':
    case 'Coffee':
    case 'Paket Bundle':
      return '/images/menu-latte.jpg';
    case 'Non-Coffee':
    case 'Tea':
      return '/images/ekara-drink.jpg';
    case 'Rice Dish':
    case 'Warisan Nusantara':
    case 'Pasta':
      return '/images/menu-rice.jpg';
    case 'Lite Bites':
      return '/images/menu-fries.jpg';
    default:
      return '/images/menu-latte.jpg';
  }
}
