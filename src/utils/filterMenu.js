export function filterMenuItems(
  items,
  {
    categoryId = 'all',
    dietary = 'All',
    mealSession = 'All',
    cuisine = 'All',
    searchQuery = '',
  } = {}
) {
  const normalizedSearch = searchQuery.trim().toLowerCase();

  return items.filter((item) => {
    if (categoryId !== 'all' && item.categoryId !== categoryId) {
      return false;
    }
    if (dietary !== 'All' && item.dietary !== dietary) {
      return false;
    }
    if (mealSession !== 'All') {
      if (mealSession === 'Multiple Meal Sessions') {
        if (!item.mealSessions || item.mealSessions.length < 2) return false;
      } else if (!item.mealSessions.includes(mealSession)) {
        return false;
      }
    }
    if (cuisine !== 'All' && !item.cuisineTags.includes(cuisine)) {
      return false;
    }
    if (normalizedSearch) {
      const haystack = [
        item.name,
        item.shortDescription,
        item.detailedDescription,
        ...(item.ingredients || []),
        ...(item.cuisineTags || []),
      ]
        .join(' ')
        .toLowerCase();
      if (!haystack.includes(normalizedSearch)) {
        return false;
      }
    }
    return true;
  });
}
