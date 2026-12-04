import { CountryDialCode } from '../models/country-dial-code';

/** Syria first, as the default. */
export const COUNTRY_DIAL_CODES: readonly CountryDialCode[] = [
  { countryCode: 'SY', dialCode: '+963' },
  { countryCode: 'LB', dialCode: '+961' },
  { countryCode: 'JO', dialCode: '+962' },
  { countryCode: 'IQ', dialCode: '+964' },
  { countryCode: 'TR', dialCode: '+90' },
  { countryCode: 'SA', dialCode: '+966' },
  { countryCode: 'AE', dialCode: '+971' },
];
