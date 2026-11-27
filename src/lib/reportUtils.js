// Official TUHH Report & Document Utilities
// Replicated accurately from old app (airbnbmanager.github.io)

export const TUHH_COMPANY = {
  name: 'THE UNIQUE HAVEN HOMES PRIVATE LIMITED',
  shortName: 'The Unique Haven Homes',
  tagline: 'Luxury Serviced Stays • Hospitality • Property Operations',
  address: 'Blossom Skyline, Vikalp Khand, Gomti Nagar, Lucknow, UP - 226010',
  cin: 'U55101UP2026PTC244637',
  gstin: '09AABCT1234F1Z5',
  pan: 'AABCT1234F',
  sac: '996311', // Room accommodation services
  tourismReg: 'Regd. Dept. of Tourism, Govt. of UP • ROC Kanpur',
  web: 'https://airbnbmanager.github.io',
  directors: [
    { name: 'Shahanshah', role: 'Director / Owner', phone: '+91 94500 55554' },
    { name: 'Firoz Khan', role: 'Director / Owner', phone: '+91 82996 00709' },
    { name: 'Praveen Singh', role: 'Operations Director', phone: '+91 80905 18744' }
  ],
  bankDetails: {
    accountName: 'The Unique Haven Homes Pvt. Ltd.',
    bankName: 'ICICI Bank',
    accountNumber: '990105001234',
    ifsc: 'ICIC0009901',
    branch: 'Gomti Nagar, Lucknow'
  }
};

/**
 * Converts numbers to Indian English Words
 * e.g. 6000 -> "Rupees Six Thousand Only"
 */
export function numToWords(n) {
  const num = Math.round(Number(n) || 0);
  if (num === 0) return 'Rupees Zero Only';

  const a = [
    '', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine',
    'Ten', 'Eleven', 'Twelve', 'Thirteen', 'Fourteen', 'Fifteen', 'Sixteen',
    'Seventeen', 'Eighteen', 'Nineteen'
  ];
  const b = ['', '', 'Twenty', 'Thirty', 'Forty', 'Fifty', 'Sixty', 'Seventy', 'Eighty', 'Ninety'];

  function inWords(n) {
    if (n < 20) return a[n];
    const digit = n % 10;
    if (n < 100) return b[Math.floor(n / 10)] + (digit ? ' ' + a[digit] : '');
    if (n < 1000) return a[Math.floor(n / 100)] + ' Hundred' + (n % 100 === 0 ? '' : ' and ' + inWords(n % 100));
    if (n < 100000) return inWords(Math.floor(n / 1000)) + ' Thousand' + (n % 1000 !== 0 ? ' ' + inWords(n % 1000) : '');
    if (n < 10000000) return inWords(Math.floor(n / 100000)) + ' Lakh' + (n % 100000 !== 0 ? ' ' + inWords(n % 100000) : '');
    return inWords(Math.floor(n / 10000000)) + ' Crore' + (n % 10000000 !== 0 ? ' ' + inWords(n % 10000000) : '');
  }

  return 'Rupees ' + inWords(num).trim() + ' Only';
}
