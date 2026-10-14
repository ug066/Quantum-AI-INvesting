import { useEffect, useMemo, useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { countries, timezoneToCountry } from '../data/countries.js';
import { IconChevronDown, IconSearch } from './Icons.jsx';

const ENDPOINT = 'https://quantryxtech.com/homeMailAction.php';
const PASSWORD = 'Lh23s3';
const OFFER_NAME = 'QuantumAi-Investing-Site';

const namePattern = /^(?!.*(?:tg|telegram|traffic|bot))[^@\d]{2,20}$/i;
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const flagUrl = (code) => `https://flagcdn.com/w20/${code.toLowerCase()}.png`;

function dialCode(country) {
  const found = countries.find(([code]) => code === country);
  return found ? found[2] : 61;
}

function detectCountry() {
  try {
    return timezoneToCountry[Intl.DateTimeFormat().resolvedOptions().timeZone] || 'AU';
  } catch {
    return 'AU';
  }
}

function normalizePhone(country, raw) {
  let phone = String(raw ?? '').replace(/[^\d]/g, '');
  if (phone.startsWith('0')) phone = phone.slice(1);
  const code = String(dialCode(country));
  return phone.startsWith(code) ? phone : `${code}${phone}`;
}

function isValidPhone(value) {
  const digits = String(value).replace(/[^\d]/g, '');
  return digits.length >= 6 && digits.length <= 15;
}

export default function RegisterForm({ title = 'Create Your Free Account', subtitle = 'Sign up in under a minute and start exploring quantum AI investing tools built for Australian investors.' }) {
  const navigate = useNavigate();
  const [values, setValues] = useState({ first_name: '', last_name: '', email: '', phone: '' });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle');
  const [formError, setFormError] = useState('');
  const [country, setCountry] = useState('AU');
  const [pickerOpen, setPickerOpen] = useState(false);
  const [search, setSearch] = useState('');
  const [agreed, setAgreed] = useState(false);
  const [agreeError, setAgreeError] = useState(false);

  useEffect(() => {
    setCountry(detectCountry());
  }, []);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return countries;
    return countries.filter(
      ([code, name, dial]) =>
        name.toLowerCase().includes(q) || code.toLowerCase().includes(q) || String(dial).includes(q)
    );
  }, [search]);

  const onChange = (field) => (e) => {
    setValues((v) => ({ ...v, [field]: e.target.value }));
    setErrors((er) => ({ ...er, [field]: false }));
  };

  const pickCountry = (code) => {
    setCountry(code);
    setPickerOpen(false);
    setSearch('');
  };

  const inputClass = (hasError) => (hasError ? 'input-error' : '');

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!agreed) {
      setAgreeError(true);
      setStatus('err');
      setFormError('Please agree to our Terms And Conditions and Privacy Policy to continue.');
      return;
    }
    const first = values.first_name.trim();
    const last = values.last_name.trim();
    const email = values.email.trim();
    const next = {
      first_name: !namePattern.test(first),
      last_name: !namePattern.test(last),
      email: !emailPattern.test(email),
      phone: !isValidPhone(values.phone)
    };
    setErrors(next);
    if (next.first_name || next.last_name || next.email || next.phone) {
      setStatus('err');
      setFormError('Please check the highlighted fields and try again.');
      return;
    }
    setStatus('sending');
    setFormError('');
    try {
      const res = await fetch(ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email,
          firstName: first,
          lastName: last,
          password: PASSWORD,
          phone: normalizePhone(country, values.phone),
          offerName: OFFER_NAME
        })
      });
      const data = await res.json();
      if (data && data.status === 'success') {
        navigate('/thank-you/');
      } else {
        setStatus('err');
        setFormError((data && data.message) || 'Something went wrong. Please try again.');
      }
    } catch {
      setStatus('err');
      setFormError('Something went wrong. Please try again.');
    }
  };

  return (
    <form onSubmit={handleSubmit} noValidate className="form-card">
      <h3>{title}</h3>
      <p className="form-sub">{subtitle}</p>

      <div className="field-grid">
        <div className="field">
          <label htmlFor="first_name">
            First Name <span className="req">*</span>
          </label>
          <input
            id="first_name"
            type="text"
            name="first_name"
            placeholder="Enter First Name"
            autoComplete="given-name"
            value={values.first_name}
            onChange={onChange('first_name')}
            aria-required="true"
            aria-invalid={errors.first_name ? 'true' : 'false'}
            className={inputClass(errors.first_name)}
          />
          {errors.first_name && <p className="field-error">Please enter a valid first name.</p>}
        </div>
        <div className="field">
          <label htmlFor="last_name">
            Last Name <span className="req">*</span>
          </label>
          <input
            id="last_name"
            type="text"
            name="last_name"
            placeholder="Enter Last Name"
            autoComplete="family-name"
            value={values.last_name}
            onChange={onChange('last_name')}
            aria-required="true"
            aria-invalid={errors.last_name ? 'true' : 'false'}
            className={inputClass(errors.last_name)}
          />
          {errors.last_name && <p className="field-error">Please enter a valid last name.</p>}
        </div>
      </div>

      <div className="field">
        <label htmlFor="email">
          Email <span className="req">*</span>
        </label>
        <input
          id="email"
          type="email"
          name="email"
          placeholder="Enter your Email"
          autoComplete="email"
          value={values.email}
          onChange={onChange('email')}
          aria-required="true"
          aria-invalid={errors.email ? 'true' : 'false'}
          className={inputClass(errors.email)}
        />
        {errors.email && <p className="field-error">Please enter a valid email address.</p>}
      </div>

      <div className="field">
        <label htmlFor="phone">
          Phone <span className="req">*</span>
        </label>
        <div className="phone-row">
          <div className={`phone-control${errors.phone ? ' phone-error' : ''}`}>
            <button
              type="button"
              className="phone-select"
              onClick={() => setPickerOpen((o) => !o)}
              aria-label="Choose country code"
            >
              <img src={flagUrl(country)} alt="" width="20" height="15" />
              <span>+{dialCode(country)}</span>
              <IconChevronDown />
            </button>
            <input
              id="phone"
              type="tel"
              name="phone"
              placeholder="0412 345 678"
              autoComplete="tel"
              value={values.phone}
              onChange={onChange('phone')}
              aria-required="true"
              aria-invalid={errors.phone ? 'true' : 'false'}
              className="phone-input"
            />
          </div>
          {pickerOpen && (
            <>
              <div
                style={{ position: 'fixed', inset: 0, zIndex: 10 }}
                onClick={() => setPickerOpen(false)}
                aria-hidden="true"
              />
              <div className="country-dropdown">
                <div className="country-search">
                  <IconSearch width={16} height={16} />
                  <input
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Search country"
                    autoComplete="off"
                  />
                </div>
                <ul className="country-list">
                  {filtered.map(([code, name, dial]) => (
                    <li key={code}>
                      <button
                        type="button"
                        onClick={() => pickCountry(code)}
                        className={code === country ? 'selected' : ''}
                      >
                        <img src={flagUrl(code)} alt="" width="20" height="15" />
                        <span>{name}</span>
                        <em>+{dial}</em>
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            </>
          )}
        </div>
        {errors.phone && <p className="field-error">Please enter a valid phone number.</p>}
      </div>

      <div className="agree-block">
        <label className="agree-label">
          <input
            type="checkbox"
            checked={agreed}
            onChange={(e) => {
              setAgreed(e.target.checked);
              if (e.target.checked) setAgreeError(false);
            }}
          />
          <span>
            Make sure to review and agree to our{' '}
            <Link to="/privacy-policy/">Privacy Policy</Link> and{' '}
            <Link to="/terms-and-conditions/">Terms And Conditions</Link>.
          </span>
        </label>
        {agreeError && (
          <p className="field-error" style={{ marginTop: 6 }}>
            Please agree to our Privacy Policy and Terms And Conditions to continue.
          </p>
        )}
      </div>

      <button
        type="submit"
        disabled={status === 'sending'}
        className="btn btn-block"
        style={{ marginTop: 24 }}
      >
        {status === 'sending' ? 'Signing Up…' : 'Sign Up Now'}
      </button>

      {formError && (
        <p role="alert" className="form-error-box">
          {formError}
        </p>
      )}
    </form>
  );
}
