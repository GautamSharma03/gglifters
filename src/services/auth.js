const ADMIN_STORAGE_KEY = 'adminAuth';

const safeParse = (raw) => {
  if (!raw) return null;
  try {
    const parsed = JSON.parse(raw);
    if (parsed && typeof parsed === 'object' && parsed.token) {
      return parsed;
    }
  } catch (error) {
    return null;
  }
  return null;
};

export const getStoredAdmin = () => {
  const localValue = safeParse(localStorage.getItem(ADMIN_STORAGE_KEY));
  if (localValue) return localValue;

  const sessionValue = safeParse(sessionStorage.getItem(ADMIN_STORAGE_KEY));
  if (sessionValue) {
    localStorage.setItem(ADMIN_STORAGE_KEY, JSON.stringify(sessionValue));
    return sessionValue;
  }

  localStorage.removeItem(ADMIN_STORAGE_KEY);
  sessionStorage.removeItem(ADMIN_STORAGE_KEY);
  return null;
};

export const storeAdmin = (admin) => {
  const payload = {
    _id: admin?._id || '',
    username: admin?.username || '',
    token: admin?.token || '',
  };
  const serialized = JSON.stringify(payload);
  localStorage.setItem(ADMIN_STORAGE_KEY, serialized);
  sessionStorage.setItem(ADMIN_STORAGE_KEY, serialized);
};

export const clearStoredAdmin = () => {
  localStorage.removeItem(ADMIN_STORAGE_KEY);
  sessionStorage.removeItem(ADMIN_STORAGE_KEY);
};
