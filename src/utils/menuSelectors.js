import { MENU_ITEMS } from '../data/menu';
import { SIGNATURE_MENUS } from '../data/signatureMenus';

export function getMenuItemById(id) {
  return MENU_ITEMS.find((item) => item.id === id) || null;
}

export function getMenuItemsByIds(ids = []) {
  const map = new Map(MENU_ITEMS.map((item) => [item.id, item]));
  return ids.map((id) => map.get(id)).filter(Boolean);
}

export function getCollectionsForMenuItem(itemId) {
  return SIGNATURE_MENUS.filter((col) => col.menuItemIds.includes(itemId));
}
