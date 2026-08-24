import test from 'node:test';
import assert from 'node:assert/strict';
test('guest cart persists browser cart items across route navigations', async () => {
  const values = new Map();
  const storage = {
    getItem: (key) => values.get(key) ?? null,
    setItem: (key, value) => values.set(key, String(value)),
    removeItem: (key) => values.delete(key),
  };
  Object.defineProperty(globalThis, 'localStorage', { configurable: true, value: storage });

  const moduleUrl = new URL('../lib/store/cart.ts', import.meta.url);
  moduleUrl.search = `guest-cart-${Date.now()}`;
  const { useCart } = await import(moduleUrl.href);
  useCart.getState().add({ productId: 'creatine-powder', title: 'Creatine', price: 21.99, image: '', qty: 1, variant: '40' });

  const persisted = JSON.parse(values.get('espinatrade-cart'));
  assert.deepEqual(persisted.state.items, [{ productId: 'creatine-powder', title: 'Creatine', price: 21.99, image: '', qty: 1, variant: '40' }]);

  const freshModuleUrl = new URL('../lib/store/cart.ts', import.meta.url);
  freshModuleUrl.search = `guest-cart-reload-${Date.now()}`;
  const { useCart: reloadedCart } = await import(freshModuleUrl.href);
  assert.equal(reloadedCart.getState().items[0]?.productId, 'creatine-powder');
});
