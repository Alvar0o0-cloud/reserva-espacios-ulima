export const isUlimaEmail = (v) => /^[^\s@]+@ulima\.edu\.pe$/i.test(v.trim());
export const hasMinAndUpper = (v) => v.length >= 8 && /[A-Z]/.test(v);
export const hasMinUpperNumber = (v) => hasMinAndUpper(v) && /\d/.test(v);
