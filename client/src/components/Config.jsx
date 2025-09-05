
export const apiUrl = import.meta.env.VITE_API_URL

export const Currency = import.meta.env.VITE_CURRENCY

const userInfo = localStorage.getItem('userInfoLms')

export const token = userInfo ? JSON.parse(userInfo).token : null;