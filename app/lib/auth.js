'use client';

export function checkAuth() {
  if (typeof window === 'undefined') return false;
  return localStorage.getItem('isAdminAuthenticated') === 'true';
}

export function logout() {
  if (typeof window === 'undefined') return;
  localStorage.removeItem('isAdminAuthenticated');
  window.location.href = '/admin/login';
}