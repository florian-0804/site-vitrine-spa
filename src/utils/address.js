/** "12 rue X, 82100 Castelsarrasin" — la rue est facultative (ex. micro-entrepreneur à domicile). */
export const formatAddress = ({ street, zip, city } = {}) =>
  [street, [zip, city].filter(Boolean).join(" ")].filter(Boolean).join(", ");
