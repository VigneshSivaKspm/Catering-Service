export function calculateDemoSubtotal(perPersonRate, guestCount) {
  if (perPersonRate === null || perPersonRate === undefined) {
    return {
      isCustomScope: true,
      subtotal: null,
      message: 'Custom scope — no illustrative subtotal available.',
    };
  }

  const rate = Number(perPersonRate);
  const guests = Number(guestCount);

  if (!Number.isFinite(rate) || !Number.isFinite(guests) || guests <= 0) {
    return {
      isCustomScope: true,
      subtotal: null,
      message: 'Custom scope — no illustrative subtotal available.',
    };
  }

  return {
    isCustomScope: false,
    subtotal: rate * guests,
    message: null,
  };
}
