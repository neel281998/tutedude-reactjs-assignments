export function getPasswordStrength(password) {
  let score = 0;
  if (password.length >= 8) score += 1;
  if (/[A-Z]/.test(password)) score += 1;
  if (/[0-9]/.test(password)) score += 1;
  if (/[^A-Za-z0-9]/.test(password)) score += 1;
  const labels = ['Weak', 'Fair', 'Good', 'Strong', 'Very Strong'];
  return { score, label: labels[score] };
}

export function validateRegistration(values) {
  const errors = {};
  if (!values.name.trim()) {
    errors.name = 'Full name is required.';
  } else if (values.name.trim().length < 2) {
    errors.name = 'Name must be at least 2 characters.';
  }

  if (!values.email.trim()) {
    errors.email = 'Email address is required.';
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) {
    errors.email = 'Enter a valid email address.';
  }

  if (!values.phone.trim()) {
    errors.phone = 'Phone number is required.';
  } else if (!/^\d{10}$/.test(values.phone.replace(/\s|-/g, ''))) {
    errors.phone = 'Enter a valid 10-digit phone number.';
  }

  if (!values.password) {
    errors.password = 'Password is required.';
  } else if (
    values.password.length < 8 ||
    !/[A-Z]/.test(values.password) ||
    !/[0-9]/.test(values.password)
  ) {
    errors.password = 'Use 8+ chars, an uppercase letter, and a number.';
  }

  if (!values.confirmPassword) {
    errors.confirmPassword = 'Please confirm your password.';
  } else if (values.confirmPassword !== values.password) {
    errors.confirmPassword = 'Passwords do not match.';
  }

  if (!values.gender) {
    errors.gender = 'Please select your gender.';
  }

  if (!values.terms) {
    errors.terms = 'You must accept the Terms & Conditions.';
  }

  return errors;
}

export function validatePizzaOrder(order) {
  const errors = {};
  if (!order.customerName.trim()) {
    errors.customerName = 'Customer name is required.';
  }
  if (order.quantity < 1 || order.quantity > 20) {
    errors.quantity = 'Quantity must be between 1 and 20.';
  }
  if (order.fulfillment === 'delivery' && order.address.trim().length < 8) {
    errors.address = 'Please enter a complete delivery address (min 8 chars).';
  }
  return errors;
}
