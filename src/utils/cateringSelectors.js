import { CATERING_SERVICES } from '../data/cateringServices';
import { SIGNATURE_MENUS } from '../data/signatureMenus';
import { CATERING_PACKAGES } from '../data/cateringPackages';

export function findMatchingCateringConcepts({
  eventType = 'All',
  menuPreference = 'Exploring Options',
  serviceStyle = 'Not Yet Decided',
}) {
  const matchingServices = CATERING_SERVICES.filter((service) => {
    const matchesOccasion =
      eventType === 'All' ||
      service.matchingOccasions.includes(eventType);

    const matchesMenuPref =
      menuPreference === 'Exploring Options' ||
      service.menuPreferences.includes(menuPreference);

    const matchesStyle =
      serviceStyle === 'Not Yet Decided' ||
      service.serviceStyles.includes(serviceStyle);

    return matchesOccasion && matchesMenuPref && matchesStyle;
  });

  const serviceIds = new Set(matchingServices.map((s) => s.id));
  const relatedCollectionIds = new Set(
    matchingServices.flatMap((s) => s.relatedMenuCollectionIds)
  );
  const suggestedCollections = SIGNATURE_MENUS.filter((c) =>
    relatedCollectionIds.has(c.id)
  );
  const suggestedPackages = CATERING_PACKAGES.filter((pkg) =>
    pkg.relatedCollectionIds.some((cid) => relatedCollectionIds.has(cid))
  );

  return {
    services: matchingServices,
    serviceCount: serviceIds.size,
    collections: suggestedCollections,
    packages: suggestedPackages,
  };
}
