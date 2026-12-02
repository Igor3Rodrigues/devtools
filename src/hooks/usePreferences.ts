import { useEffect, useState } from 'react'
import { read, save, initialFavorites } from '../core/storage/preferences'
export function usePreferences() {
  const [lang,setLang] = useState(read('dt-lang','pt') === 'en' ? 'en' : 'pt')
  const [theme,setTheme] = useState(() => { const value = read('dt-theme','system'); return ['light','dark','system'].includes(value) ? value : 'system' })
  const [favorites,setFavorites] = useState(initialFavorites)
  const pt = lang === 'pt'
  useEffect(() => { save('dt-lang',lang); document.documentElement.lang = pt ? 'pt-BR' : 'en' },[lang,pt])
  useEffect(() => { save('dt-theme',theme) },[theme])
  useEffect(() => { save('dt-favorites',JSON.stringify(favorites)) },[favorites])
  const toggleFavorite = (id: string) => setFavorites(old=>old.includes(id)?old.filter(x=>x!==id):[...old,id])
  return {pt, setLang, theme, setTheme, favorites, toggleFavorite}
}
