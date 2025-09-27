export const saveToken = (token: string) => {
  if (typeof window !== 'undefined') localStorage.setItem('TOKEN', token);
};
export const clearToken = () => {
  if (typeof window !== 'undefined') {
    localStorage.removeItem('TOKEN');
    localStorage.removeItem('USER_NAME');
  }
};
export const getToken = () => (typeof window === 'undefined' ? null : localStorage.getItem('TOKEN'));
export function useRequireAuth(redirect = '/') {
  // simple client-side protection
  if (typeof window === 'undefined') return;
  const token = localStorage.getItem('TOKEN');
  if (!token) {
    window.location.href = redirect;
  }
}
