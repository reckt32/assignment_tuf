export function validateEmail(email: string): string | null {
  if (!email.trim()) return 'Email is required';
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!re.test(email)) return 'Enter a valid email address';
  return null;
}

export function validatePassword(password: string): string | null {
  if (!password) return 'Password is required';
  if (password.length < 6) return 'Password must be at least 6 characters';
  return null;
}

export function validateConfirmPassword(password: string, confirm: string): string | null {
  if (!confirm) return 'Please confirm your password';
  if (password !== confirm) return 'Passwords do not match';
  return null;
}

export function validateFullName(name: string): string | null {
  if (!name.trim()) return 'Full name is required';
  if (name.trim().length < 2) return 'Name must be at least 2 characters';
  return null;
}

export function validateAmount(amount: string): string | null {
  const normalized = amount.trim();
  if (!normalized) return 'Amount is required';
  if (!/^\d+(\.\d{1,2})?$/.test(normalized)) {
    return 'Enter a valid amount with up to 2 decimal places';
  }
  const num = Number(normalized);
  if (!Number.isFinite(num) || num <= 0) return 'Enter a valid positive amount';
  return null;
}

export function validateDate(date: string): string | null {
  const normalized = date.trim();
  if (!normalized) return 'Date is required';
  if (!/^\d{4}-\d{2}-\d{2}$/.test(normalized)) {
    return 'Use YYYY-MM-DD format';
  }

  const parsed = new Date(`${normalized}T00:00:00`);
  if (Number.isNaN(parsed.getTime())) return 'Enter a valid calendar date';
  if (parsed.toISOString().slice(0, 10) !== normalized) return 'Enter a valid calendar date';

  const today = new Date();
  today.setHours(0, 0, 0, 0);
  if (parsed > today) return 'Date cannot be in the future';

  return null;
}
