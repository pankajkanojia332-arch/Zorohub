const PRODUCTS = [
  ["shockproof-phone-case", "Shockproof Phone Case", 249],
  ["adjustable-phone-stand", "Adjustable Phone Stand", 279],
  ["privacy-screen-guard", "Privacy Screen Guard", 699],
  ["usb-c-fast-charge-cable", "USB-C Fast Charge Cable", 249],
  ["lightning-charge-cable", "Lightning Charge Cable", 499],
  ["micro-usb-charge-cable", "Micro-USB Charge Cable", 599],
  ["wireless-earbuds", "Wireless Earbuds", 1299],
  ["wired-usb-c-earphones", "Wired USB-C Earphones", 399],
  ["earbud-carry-case", "Earbud Carry Case", 199],
  ["over-ear-bluetooth-headphones", "Over-Ear Bluetooth Headphones", 1799],
  ["wired-studio-headphones", "Wired Studio Headphones", 899],
  ["compact-bluetooth-headphones", "Compact Bluetooth Headphones", 2499],
  ["usb-c-laptop-hub", "USB-C Laptop Hub", 1499],
  ["wireless-mouse", "Wireless Optical Mouse", 599],
  ["adjustable-laptop-stand", "Adjustable Laptop Stand", 999],
  ["car-phone-holder", "Car Phone Holder", 449],
  ["cable-organizer-set", "Cable Organizer Set", 249],
  ["bluetooth-car-receiver", "Bluetooth Car Audio Receiver", 799]
].map(([id, name, price]) => ({ id, name, price }));

const productMap = new Map(PRODUCTS.map(product => [product.id, product]));

function validateItems(rawItems) {
  if (!Array.isArray(rawItems) || !rawItems.length) throw new Error("Cart is empty");
  const items = rawItems.map(item => {
    const product = productMap.get(item && item.id);
    const quantity = Number(item && item.quantity);
    if (!product || !Number.isInteger(quantity) || quantity < 1 || quantity > 10) {
      throw new Error("Invalid cart item");
    }
    return { id: product.id, name: product.name, price: product.price, quantity };
  });
  const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  if (total < 1) throw new Error("Invalid order amount");
  return { items, total };
}

module.exports = { validateItems };
