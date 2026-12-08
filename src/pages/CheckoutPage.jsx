import { useState } from 'react';
import { CheckCircle2, Copy, ShoppingBag } from 'lucide-react';
import { siteConfig } from '@/data/siteConfig';
import { useCart } from '@/hooks/useCart';
import {
  buildWhatsAppUrl,
  formatPrice,
  validateEmail,
  validatePhone,
} from '@/utils/formatters';
import {
  Container,
  PrimaryButton,
  ProductVisualFrame,
  SecondaryButton,
  SectionHeading,
} from '@/components/common';

const INITIAL_FORM = {
  fullName: '',
  phone: '',
  email: '',
  address: '',
  city: '',
  state: '',
  pinCode: '',
  notes: '',
};

export default function CheckoutPage() {
  const { items, itemCount, subtotal, hasUnpricedItems, clearCart } = useCart();
  const [values, setValues] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [confirmedOrder, setConfirmedOrder] = useState(null);
  const [copied, setCopied] = useState(false);

  const formattedSubtotal = formatPrice(subtotal);

  const handleChange = (field) => (event) => {
    const nextValue = event.target.value;
    setValues((prev) => ({ ...prev, [field]: nextValue }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: '' }));
    }
  };

  const validate = () => {
    const nextErrors = {};
    if (!values.fullName.trim()) nextErrors.fullName = 'Full name is required.';
    if (!validatePhone(values.phone)) nextErrors.phone = 'Enter a valid 10+ digit phone number.';
    if (!validateEmail(values.email)) nextErrors.email = 'Enter a valid email address.';
    if (!values.address.trim()) nextErrors.address = 'Delivery address is required.';
    if (!values.city.trim()) nextErrors.city = 'City is required.';
    if (!values.state.trim()) nextErrors.state = 'State is required.';
    if (!/^\d{6}$/.test(values.pinCode.trim())) {
      nextErrors.pinCode = 'Enter a valid 6-digit PIN code.';
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!validate() || items.length === 0) {
      return;
    }

    const orderNumber = `TT-ORD-${Date.now().toString().slice(-6)}`;
    const snapshot = {
      orderNumber,
      customer: { ...values },
      items: items.map((item) => ({ ...item })),
      itemCount,
      subtotal,
      hasUnpricedItems,
    };

    clearCart();
    setConfirmedOrder(snapshot);
  };

  if (confirmedOrder) {
    const orderText = [
      `T TONIC Order Request (${confirmedOrder.orderNumber})`,
      `Customer: ${confirmedOrder.customer.fullName}`,
      `Phone: ${confirmedOrder.customer.phone}`,
      `Email: ${confirmedOrder.customer.email}`,
      `Delivery: ${confirmedOrder.customer.address}, ${confirmedOrder.customer.city}, ${confirmedOrder.customer.state} - ${confirmedOrder.customer.pinCode}`,
      ...confirmedOrder.items.map(
        (item) => `- ${item.name} (${item.packSize}) × ${item.quantity}`
      ),
      confirmedOrder.customer.notes ? `Notes: ${confirmedOrder.customer.notes}` : null,
    ]
      .filter(Boolean)
      .join('\n');

    const whatsappHref = buildWhatsAppUrl(siteConfig.contact.whatsappNumber, orderText);

    const handleCopy = async () => {
      try {
        await navigator.clipboard.writeText(orderText);
        setCopied(true);
      } catch {
        setCopied(false);
      }
    };

    return (
      <section className="py-16 sm:py-20">
        <Container size="md">
          <div className="rounded-[var(--radius-xl)] border border-[var(--color-border)] bg-[var(--color-surface)] p-8 sm:p-10 shadow-[var(--shadow-card)]">
            <div className="flex items-start gap-3">
              <CheckCircle2 className="mt-1 h-7 w-7 shrink-0 text-[var(--color-primary)]" aria-hidden="true" />
              <div>
                <span className="text-xs font-semibold uppercase tracking-[var(--tracking-eyebrow)] text-[var(--color-secondary-dark)]">
                  Order Reference · {confirmedOrder.orderNumber}
                </span>
                <h1 className="mt-1 font-[var(--font-display)] text-3xl font-semibold text-[var(--color-text-primary)]">
                  Thank You for Your Order
                </h1>
                <p className="mt-2 text-sm text-[var(--color-text-secondary)]">
                  Your order details for {confirmedOrder.itemCount} pack
                  {confirmedOrder.itemCount === 1 ? '' : 's'} have been recorded. Our team will confirm dispatch
                  and payment details directly with you.
                </p>
              </div>
            </div>

            <div className="mt-6 rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-bg-cream)] p-4 text-xs font-mono whitespace-pre-line text-[var(--color-text-secondary)]">
              {orderText}
            </div>

            <div className="mt-6 flex flex-wrap gap-3">
              {whatsappHref ? (
                <PrimaryButton
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Confirm on WhatsApp
                </PrimaryButton>
              ) : (
                <PrimaryButton
                  leftIcon={<Copy className="h-4 w-4" />}
                  onClick={handleCopy}
                >
                  {copied ? 'Copied Order Summary' : 'Copy Order Summary'}
                </PrimaryButton>
              )}
              <SecondaryButton variant="outline" to="/shop">
                Back to Shop
              </SecondaryButton>
            </div>
          </div>
        </Container>
      </section>
    );
  }

  return (
    <div className="bg-[var(--color-bg-cream)] pb-20">
      <section className="border-b border-[var(--color-border)] bg-[var(--color-bg-cream-alt)] py-12 sm:py-16">
        <Container size="xl">
          <SectionHeading
            eyebrow="Order Details"
            title="Checkout"
            subtitle="Complete your delivery details to place your T TONIC order request."
          />
        </Container>
      </section>

      <section className="pt-10 sm:pt-12">
        <Container size="xl">
          {items.length === 0 ? (
            <div className="mx-auto max-w-lg rounded-[var(--radius-xl)] border border-[var(--color-border)] bg-[var(--color-surface)] p-10 text-center shadow-[var(--shadow-card)]">
              <ShoppingBag className="mx-auto h-10 w-10 text-[var(--color-primary)]" aria-hidden="true" />
              <h2 className="mt-4 font-[var(--font-display)] text-2xl font-semibold text-[var(--color-text-primary)]">
                No Items to Checkout
              </h2>
              <p className="mt-2 text-sm text-[var(--color-text-secondary)]">
                Add T Tonic Chai Masala (100g) to your cart before proceeding to checkout.
              </p>
              <div className="mt-6">
                <PrimaryButton to="/shop">Go to Shop</PrimaryButton>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
              <form
                onSubmit={handleSubmit}
                noValidate
                className="rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-surface)] p-6 sm:p-8 shadow-[var(--shadow-card)] lg:col-span-7"
              >
                <h2 className="font-[var(--font-display)] text-2xl font-semibold text-[var(--color-text-primary)]">
                  Customer & Delivery Details
                </h2>

                <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div className="sm:col-span-2">
                    <label
                      htmlFor="checkout-fullName"
                      className="mb-1.5 block text-xs font-semibold uppercase tracking-[var(--tracking-wide)] text-[var(--color-text-secondary)]"
                    >
                      Full Name *
                    </label>
                    <input
                      id="checkout-fullName"
                      type="text"
                      value={values.fullName}
                      onChange={handleChange('fullName')}
                      className="w-full rounded-[var(--radius-sm)] border border-[var(--color-border-strong)] bg-[var(--color-surface)] px-3.5 py-2.5 text-sm focus:border-[var(--color-primary)] focus:outline-none"
                    />
                    {errors.fullName && <p className="mt-1 text-xs text-[var(--color-primary)]">{errors.fullName}</p>}
                  </div>

                  <div>
                    <label
                      htmlFor="checkout-phone"
                      className="mb-1.5 block text-xs font-semibold uppercase tracking-[var(--tracking-wide)] text-[var(--color-text-secondary)]"
                    >
                      Phone Number *
                    </label>
                    <input
                      id="checkout-phone"
                      type="tel"
                      value={values.phone}
                      onChange={handleChange('phone')}
                      className="w-full rounded-[var(--radius-sm)] border border-[var(--color-border-strong)] bg-[var(--color-surface)] px-3.5 py-2.5 text-sm focus:border-[var(--color-primary)] focus:outline-none"
                    />
                    {errors.phone && <p className="mt-1 text-xs text-[var(--color-primary)]">{errors.phone}</p>}
                  </div>

                  <div>
                    <label
                      htmlFor="checkout-email"
                      className="mb-1.5 block text-xs font-semibold uppercase tracking-[var(--tracking-wide)] text-[var(--color-text-secondary)]"
                    >
                      Email Address *
                    </label>
                    <input
                      id="checkout-email"
                      type="email"
                      value={values.email}
                      onChange={handleChange('email')}
                      className="w-full rounded-[var(--radius-sm)] border border-[var(--color-border-strong)] bg-[var(--color-surface)] px-3.5 py-2.5 text-sm focus:border-[var(--color-primary)] focus:outline-none"
                    />
                    {errors.email && <p className="mt-1 text-xs text-[var(--color-primary)]">{errors.email}</p>}
                  </div>

                  <div className="sm:col-span-2">
                    <label
                      htmlFor="checkout-address"
                      className="mb-1.5 block text-xs font-semibold uppercase tracking-[var(--tracking-wide)] text-[var(--color-text-secondary)]"
                    >
                      Delivery Address *
                    </label>
                    <input
                      id="checkout-address"
                      type="text"
                      value={values.address}
                      onChange={handleChange('address')}
                      placeholder="House / Flat, Street, Area"
                      className="w-full rounded-[var(--radius-sm)] border border-[var(--color-border-strong)] bg-[var(--color-surface)] px-3.5 py-2.5 text-sm focus:border-[var(--color-primary)] focus:outline-none"
                    />
                    {errors.address && <p className="mt-1 text-xs text-[var(--color-primary)]">{errors.address}</p>}
                  </div>

                  <div>
                    <label
                      htmlFor="checkout-city"
                      className="mb-1.5 block text-xs font-semibold uppercase tracking-[var(--tracking-wide)] text-[var(--color-text-secondary)]"
                    >
                      City *
                    </label>
                    <input
                      id="checkout-city"
                      type="text"
                      value={values.city}
                      onChange={handleChange('city')}
                      className="w-full rounded-[var(--radius-sm)] border border-[var(--color-border-strong)] bg-[var(--color-surface)] px-3.5 py-2.5 text-sm focus:border-[var(--color-primary)] focus:outline-none"
                    />
                    {errors.city && <p className="mt-1 text-xs text-[var(--color-primary)]">{errors.city}</p>}
                  </div>

                  <div>
                    <label
                      htmlFor="checkout-state"
                      className="mb-1.5 block text-xs font-semibold uppercase tracking-[var(--tracking-wide)] text-[var(--color-text-secondary)]"
                    >
                      State *
                    </label>
                    <input
                      id="checkout-state"
                      type="text"
                      value={values.state}
                      onChange={handleChange('state')}
                      className="w-full rounded-[var(--radius-sm)] border border-[var(--color-border-strong)] bg-[var(--color-surface)] px-3.5 py-2.5 text-sm focus:border-[var(--color-primary)] focus:outline-none"
                    />
                    {errors.state && <p className="mt-1 text-xs text-[var(--color-primary)]">{errors.state}</p>}
                  </div>

                  <div>
                    <label
                      htmlFor="checkout-pinCode"
                      className="mb-1.5 block text-xs font-semibold uppercase tracking-[var(--tracking-wide)] text-[var(--color-text-secondary)]"
                    >
                      PIN Code *
                    </label>
                    <input
                      id="checkout-pinCode"
                      type="text"
                      maxLength={6}
                      value={values.pinCode}
                      onChange={handleChange('pinCode')}
                      placeholder="6-digit PIN"
                      className="w-full rounded-[var(--radius-sm)] border border-[var(--color-border-strong)] bg-[var(--color-surface)] px-3.5 py-2.5 text-sm focus:border-[var(--color-primary)] focus:outline-none"
                    />
                    {errors.pinCode && <p className="mt-1 text-xs text-[var(--color-primary)]">{errors.pinCode}</p>}
                  </div>

                  <div className="sm:col-span-2">
                    <label
                      htmlFor="checkout-notes"
                      className="mb-1.5 block text-xs font-semibold uppercase tracking-[var(--tracking-wide)] text-[var(--color-text-secondary)]"
                    >
                      Order Notes (Optional)
                    </label>
                    <textarea
                      id="checkout-notes"
                      rows={3}
                      value={values.notes}
                      onChange={handleChange('notes')}
                      placeholder="Delivery preferences or landmarks..."
                      className="w-full rounded-[var(--radius-sm)] border border-[var(--color-border-strong)] bg-[var(--color-surface)] px-3.5 py-2.5 text-sm focus:border-[var(--color-primary)] focus:outline-none"
                    />
                  </div>
                </div>

                <div className="mt-6">
                  <PrimaryButton type="submit" size="lg" fullWidth>
                    Place Order Request
                  </PrimaryButton>
                </div>
              </form>

              <div className="lg:col-span-5">
                <div className="rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-surface)] p-6 shadow-[var(--shadow-card)]">
                  <h2 className="font-[var(--font-display)] text-2xl font-semibold text-[var(--color-text-primary)]">
                    Order Summary
                  </h2>

                  <ul className="mt-5 divide-y divide-[var(--color-border)]">
                    {items.map((item) => (
                      <li key={item.id} className="flex items-center gap-4 py-4">
                        <div className="w-16 shrink-0 overflow-hidden rounded-[var(--radius-sm)]">
                          <ProductVisualFrame
                            imageSrc={item.image}
                            imageAlt={item.name}
                            packSize={item.packSize}
                            title={item.name}
                            aspectRatio="1/1"
                            compact
                          />
                        </div>
                        <div className="min-w-0 flex-1">
                          <p className="font-[var(--font-display)] text-base font-semibold text-[var(--color-text-primary)]">
                            {item.name}
                          </p>
                          <p className="text-xs text-[var(--color-text-muted)]">
                            {item.packSize} · Qty: {item.quantity}
                          </p>
                        </div>
                        <span className="text-sm font-semibold text-[var(--color-primary)]">
                          {typeof item.price === 'number'
                            ? formatPrice(item.price * item.quantity)
                            : 'On Request'}
                        </span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-4 space-y-2 border-t border-[var(--color-border)] pt-4 text-sm">
                    <div className="flex items-center justify-between">
                      <span className="text-[var(--color-text-secondary)]">Total Packs</span>
                      <span className="font-semibold text-[var(--color-text-primary)]">{itemCount}</span>
                    </div>
                    <div className="flex items-center justify-between text-base font-semibold">
                      <span className="text-[var(--color-text-primary)]">Estimated Total</span>
                      <span className="font-[var(--font-display)] text-lg text-[var(--color-primary)]">
                        {hasUnpricedItems ? 'Confirmed by Team' : formattedSubtotal}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </Container>
      </section>
    </div>
  );
}
