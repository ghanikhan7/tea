import { useState } from 'react';
import { CheckCircle2, Copy, Send } from 'lucide-react';
import { siteConfig } from '@/data/siteConfig';
import { buildWhatsAppUrl, validateEmail, validatePhone } from '@/utils/formatters';
import PrimaryButton from './PrimaryButton';
import SecondaryButton from './SecondaryButton';

const FORM_META = {
  distributor: {
    title: 'Distributor & Trade Partnership Enquiry',
    submitLabel: 'Submit Distributor Enquiry',
    roles: ['Distributor', 'Super-Stockist', 'Supermarket Chain', 'Retail Partner'],
    referencePrefix: 'TT-DIST',
  },
  bulk: {
    title: 'Bulk & Wholesale Order Enquiry',
    submitLabel: 'Request Bulk Quote',
    roles: [
      'Wholesaler',
      'Supermarket / Grocery',
      'Restaurant / Cafe',
      'Hotel / Hospitality',
      'Corporate Pantry',
      'Catering / Events',
      'Other Bulk Buyer',
    ],
    referencePrefix: 'TT-BULK',
  },
  contact: {
    title: 'Send Us a Message',
    submitLabel: 'Send Enquiry',
    topics: [
      'Product Enquiry (100g Pack)',
      'Order Assistance',
      'Distributor Partnership',
      'Bulk / HoReCa Supply',
      'General Enquiry',
    ],
    referencePrefix: 'TT-MSG',
  },
};

function getInitialValues(type) {
  return {
    fullName: '',
    companyName: '',
    businessRole:
      type === 'distributor'
        ? FORM_META.distributor.roles[0]
        : type === 'bulk'
          ? FORM_META.bulk.roles[0]
          : FORM_META.contact.topics[0],
    cityState: '',
    phone: '',
    email: '',
    volumeOrTerritory: '',
    message: '',
  };
}

export default function EnquiryForm({
  type = 'contact',
  theme = 'light',
  className = '',
}) {
  const meta = FORM_META[type] || FORM_META.contact;
  const isDark = theme === 'dark';

  const [values, setValues] = useState(() => getInitialValues(type));
  const [errors, setErrors] = useState({});
  const [submittedRecord, setSubmittedRecord] = useState(null);
  const [copied, setCopied] = useState(false);

  const labelClass = isDark
    ? 'block text-xs font-semibold uppercase tracking-[var(--tracking-wide)] text-[var(--color-secondary-light)] mb-1.5'
    : 'block text-xs font-semibold uppercase tracking-[var(--tracking-wide)] text-[var(--color-text-secondary)] mb-1.5';

  const inputClass = isDark
    ? 'w-full rounded-[var(--radius-sm)] border border-[var(--color-secondary)]/35 bg-[var(--color-surface)]/10 px-3.5 py-2.5 text-sm text-[var(--color-text-inverse)] placeholder:text-[var(--color-text-inverse)]/50 focus:border-[var(--color-secondary-light)] focus:outline-none focus:ring-2 focus:ring-[var(--color-secondary)]/40'
    : 'w-full rounded-[var(--radius-sm)] border border-[var(--color-border-strong)] bg-[var(--color-surface)] px-3.5 py-2.5 text-sm text-[var(--color-text-primary)] placeholder:text-[var(--color-text-muted)] focus:border-[var(--color-primary)] focus:outline-none focus:ring-2 focus:ring-[var(--color-secondary)]/35';

  const errorClass = isDark ? 'mt-1 text-xs text-[var(--color-secondary-light)]' : 'mt-1 text-xs text-[var(--color-primary)]';

  const handleChange = (field) => (event) => {
    const nextValue = event.target.value;
    setValues((prev) => ({ ...prev, [field]: nextValue }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: '' }));
    }
  };

  const validate = () => {
    const nextErrors = {};

    if (!values.fullName.trim()) {
      nextErrors.fullName = 'Please enter your full name.';
    }

    if (type !== 'contact' && !values.companyName.trim()) {
      nextErrors.companyName = 'Please enter your business or firm name.';
    }

    if (type !== 'contact' && !values.cityState.trim()) {
      nextErrors.cityState = 'Please enter your city and state.';
    }

    if (!values.phone.trim()) {
      nextErrors.phone = 'Please enter a valid contact number.';
    } else if (!validatePhone(values.phone)) {
      nextErrors.phone = 'Enter at least 10 digits.';
    }

    if (type !== 'contact' && !values.email.trim()) {
      nextErrors.email = 'Please enter your business email.';
    } else if (values.email.trim() && !validateEmail(values.email)) {
      nextErrors.email = 'Please enter a valid email address.';
    }

    if (type === 'contact' && !values.message.trim()) {
      nextErrors.message = 'Please enter your enquiry message.';
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!validate()) {
      return;
    }

    const referenceId = `${meta.referencePrefix}-${Date.now().toString().slice(-6)}`;
    setSubmittedRecord({
      referenceId,
      type,
      ...values,
    });
    setCopied(false);
  };

  const buildSummaryText = (record) => {
    const lines = [
      `T TONIC Enquiry (${record.referenceId})`,
      `Type: ${meta.title}`,
      `Name: ${record.fullName}`,
      record.companyName ? `Business: ${record.companyName}` : null,
      `Category/Topic: ${record.businessRole}`,
      record.cityState ? `Location: ${record.cityState}` : null,
      `Phone: ${record.phone}`,
      record.email ? `Email: ${record.email}` : null,
      record.volumeOrTerritory ? `Details: ${record.volumeOrTerritory}` : null,
      record.message ? `Message: ${record.message}` : null,
    ].filter(Boolean);

    return lines.join('\n');
  };

  const handleCopySummary = async () => {
    if (!submittedRecord) {
      return;
    }
    try {
      await navigator.clipboard.writeText(buildSummaryText(submittedRecord));
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };

  const handleReset = () => {
    setValues(getInitialValues(type));
    setErrors({});
    setSubmittedRecord(null);
    setCopied(false);
  };

  if (submittedRecord) {
    const summaryText = buildSummaryText(submittedRecord);
    const whatsappHref = buildWhatsAppUrl(siteConfig.contact.whatsappNumber, summaryText);

    return (
      <div
        className={`rounded-[var(--radius-lg)] border p-6 sm:p-8 ${
          isDark
            ? 'border-[var(--color-secondary)]/50 bg-[var(--color-primary)]/40 text-[var(--color-text-inverse)]'
            : 'border-[var(--color-border)] bg-[var(--color-surface)] text-[var(--color-text-primary)] shadow-[var(--shadow-card)]'
        } ${className}`.trim()}
      >
        <div className="flex items-start gap-3">
          <CheckCircle2
            className={`h-6 w-6 shrink-0 mt-0.5 ${
              isDark ? 'text-[var(--color-secondary-light)]' : 'text-[var(--color-primary)]'
            }`}
            aria-hidden="true"
          />
          <div>
            <span
              className={`text-xs font-semibold uppercase tracking-[var(--tracking-eyebrow)] ${
                isDark ? 'text-[var(--color-secondary-light)]' : 'text-[var(--color-secondary-dark)]'
              }`}
            >
              Reference · {submittedRecord.referenceId}
            </span>
            <h3 className="mt-1 font-[var(--font-display)] text-2xl font-semibold">
              Enquiry Recorded Successfully
            </h3>
            <p
              className={`mt-2 text-sm leading-[var(--leading-normal)] ${
                isDark ? 'text-[var(--color-text-inverse)]/85' : 'text-[var(--color-text-secondary)]'
              }`}
            >
              Thank you, {submittedRecord.fullName}. Your details for{' '}
              <strong>{submittedRecord.businessRole}</strong> have been prepared.
            </p>
          </div>
        </div>

        <div
          className={`mt-5 rounded-[var(--radius-md)] border p-4 text-xs font-mono whitespace-pre-line ${
            isDark
              ? 'border-[var(--color-secondary)]/30 bg-[var(--color-primary-dark)]/70 text-[var(--color-text-inverse)]/90'
              : 'border-[var(--color-border)] bg-[var(--color-bg-cream)] text-[var(--color-text-secondary)]'
          }`}
        >
          {summaryText}
        </div>

        <div className="mt-6 flex flex-wrap items-center gap-3">
          {whatsappHref ? (
            <SecondaryButton
              variant="gold"
              size="sm"
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
            >
              Send via WhatsApp
            </SecondaryButton>
          ) : (
            <SecondaryButton
              variant={isDark ? 'gold' : 'outline'}
              size="sm"
              leftIcon={<Copy className="h-3.5 w-3.5" />}
              onClick={handleCopySummary}
            >
              {copied ? 'Copied Summary' : 'Copy Enquiry Summary'}
            </SecondaryButton>
          )}

          <SecondaryButton
            variant={isDark ? 'light' : 'ghost'}
            size="sm"
            onClick={handleReset}
          >
            Submit Another Enquiry
          </SecondaryButton>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className={`rounded-[var(--radius-lg)] border p-6 sm:p-8 ${
        isDark
          ? 'border-[var(--color-secondary)]/35 bg-[var(--color-primary)]/35'
          : 'border-[var(--color-border)] bg-[var(--color-surface)] shadow-[var(--shadow-card)]'
      } ${className}`.trim()}
    >
      <h3
        className={`font-[var(--font-display)] text-xl sm:text-2xl font-semibold ${
          isDark ? 'text-[var(--color-text-inverse)]' : 'text-[var(--color-text-primary)]'
        }`}
      >
        {meta.title}
      </h3>

      <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor={`${type}-fullName`} className={labelClass}>
            {type === 'bulk' ? 'Contact Person *' : 'Full Name *'}
          </label>
          <input
            id={`${type}-fullName`}
            type="text"
            value={values.fullName}
            onChange={handleChange('fullName')}
            placeholder="Your full name"
            className={inputClass}
          />
          {errors.fullName && <p className={errorClass}>{errors.fullName}</p>}
        </div>

        {type !== 'contact' ? (
          <div>
            <label htmlFor={`${type}-companyName`} className={labelClass}>
              Business / Firm Name *
            </label>
            <input
              id={`${type}-companyName`}
              type="text"
              value={values.companyName}
              onChange={handleChange('companyName')}
              placeholder="Company or store name"
              className={inputClass}
            />
            {errors.companyName && <p className={errorClass}>{errors.companyName}</p>}
          </div>
        ) : (
          <div>
            <label htmlFor={`${type}-phone`} className={labelClass}>
              Phone Number *
            </label>
            <input
              id={`${type}-phone`}
              type="tel"
              value={values.phone}
              onChange={handleChange('phone')}
              placeholder="10-digit mobile number"
              className={inputClass}
            />
            {errors.phone && <p className={errorClass}>{errors.phone}</p>}
          </div>
        )}

        <div>
          <label htmlFor={`${type}-businessRole`} className={labelClass}>
            {type === 'contact' ? 'Enquiry Topic' : 'Business Category'}
          </label>
          <select
            id={`${type}-businessRole`}
            value={values.businessRole}
            onChange={handleChange('businessRole')}
            className={inputClass}
          >
            {(meta.roles || meta.topics).map((option) => (
              <option
                key={option}
                value={option}
                className="bg-[var(--color-surface)] text-[var(--color-text-primary)]"
              >
                {option}
              </option>
            ))}
          </select>
        </div>

        {type !== 'contact' ? (
          <div>
            <label htmlFor={`${type}-cityState`} className={labelClass}>
              City & State *
            </label>
            <input
              id={`${type}-cityState`}
              type="text"
              value={values.cityState}
              onChange={handleChange('cityState')}
              placeholder="e.g. Hyderabad, Telangana"
              className={inputClass}
            />
            {errors.cityState && <p className={errorClass}>{errors.cityState}</p>}
          </div>
        ) : (
          <div>
            <label htmlFor={`${type}-email`} className={labelClass}>
              Email Address
            </label>
            <input
              id={`${type}-email`}
              type="email"
              value={values.email}
              onChange={handleChange('email')}
              placeholder="you@example.com"
              className={inputClass}
            />
            {errors.email && <p className={errorClass}>{errors.email}</p>}
          </div>
        )}

        {type !== 'contact' && (
          <>
            <div>
              <label htmlFor={`${type}-phone`} className={labelClass}>
                Phone / WhatsApp *
              </label>
              <input
                id={`${type}-phone`}
                type="tel"
                value={values.phone}
                onChange={handleChange('phone')}
                placeholder="10-digit mobile number"
                className={inputClass}
              />
              {errors.phone && <p className={errorClass}>{errors.phone}</p>}
            </div>

            <div>
              <label htmlFor={`${type}-email`} className={labelClass}>
                Business Email *
              </label>
              <input
                id={`${type}-email`}
                type="email"
                value={values.email}
                onChange={handleChange('email')}
                placeholder="business@company.com"
                className={inputClass}
              />
              {errors.email && <p className={errorClass}>{errors.email}</p>}
            </div>

            <div className="sm:col-span-2">
              <label htmlFor={`${type}-volumeOrTerritory`} className={labelClass}>
                {type === 'distributor'
                  ? 'Target Territory / Retail Network'
                  : 'Estimated Quantity (100g Packs / Monthly Volume)'}
              </label>
              <input
                id={`${type}-volumeOrTerritory`}
                type="text"
                value={values.volumeOrTerritory}
                onChange={handleChange('volumeOrTerritory')}
                placeholder={
                  type === 'distributor'
                    ? 'Regions, towns, or store network covered'
                    : 'e.g. 50 packs of T Tonic Chai Masala (100g)'
                }
                className={inputClass}
              />
            </div>
          </>
        )}

        <div className="sm:col-span-2">
          <label htmlFor={`${type}-message`} className={labelClass}>
            {type === 'contact' ? 'Message *' : 'Additional Requirements'}
          </label>
          <textarea
            id={`${type}-message`}
            rows={type === 'contact' ? 4 : 3}
            value={values.message}
            onChange={handleChange('message')}
            placeholder="Share your requirements or questions for the T TONIC team..."
            className={inputClass}
          />
          {errors.message && <p className={errorClass}>{errors.message}</p>}
        </div>
      </div>

      <div className="mt-6">
        {isDark ? (
          <SecondaryButton
            type="submit"
            variant="gold"
            fullWidth
            rightIcon={<Send className="h-4 w-4" />}
          >
            {meta.submitLabel}
          </SecondaryButton>
        ) : (
          <PrimaryButton
            type="submit"
            fullWidth
            rightIcon={<Send className="h-4 w-4" />}
          >
            {meta.submitLabel}
          </PrimaryButton>
        )}
      </div>
    </form>
  );
}
