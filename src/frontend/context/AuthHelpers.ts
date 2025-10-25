export async function getToken(): Promise<string | null> {
  try {
    if (typeof window === 'undefined') return null
    return localStorage.getItem('fb_token')
  } catch (e) {
    return null
  }
}
