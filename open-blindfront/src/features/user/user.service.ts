const KEY = "openblind_user";

export function saveUser(user: any) {
  localStorage.setItem(KEY, JSON.stringify(user));
}

export function getUser() {
  const data = localStorage.getItem(KEY);
  return data ? JSON.parse(data) : null;
}
