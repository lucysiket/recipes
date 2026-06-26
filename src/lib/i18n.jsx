import { createContext, useContext, useEffect, useState } from 'react'

// UI strings per language. Recipe titles/bodies come from the data
// (titleJa field + /recipes-jp/<id>-jp.md), not from here.
const STRINGS = {
  en: {
    siteTitle: "Lucy's Recipes",
    homeDescription: 'Explore the meals made by Lucy!',
    home: 'Home',
    breadcrumbRoot: 'recipes',
    viewRecipe: 'View recipe',
    loadingList: 'Loading recipes',
    loadingRecipe: 'Loading recipe',
    empty: 'No recipes here yet.',
    ingredients: 'Ingredients',
    method: 'Method',
    notFoundTitle: 'Page not found',
    notFoundBody: "That recipe or page doesn't exist.",
    missingRecipe: 'The recipe for this meal is not yet available.',
    categoryLabel: { dinner: 'Dinner', dessert: 'Dessert', snacks: 'Snacks' },
    menuTitle: {
      dinner: 'Dinner Menu',
      dessert: 'Dessert Menu',
      snacks: 'Snacks Menu',
    },
    serves: (n) => `Serves ${n}`,
  },
  ja: {
    siteTitle: 'ルーシーのレシピ',
    homeDescription: 'ルーシーのレシピを見てください！',
    home: 'ホーム',
    breadcrumbRoot: 'レシピ',
    viewRecipe: 'レシピを見る',
    loadingList: '読み込み中',
    loadingRecipe: '読み込み中',
    empty: 'まだレシピがありません。',
    ingredients: '材料',
    method: '作り方',
    notFoundTitle: 'ページが見つかりません',
    notFoundBody: 'そのレシピまたはページは存在しません。',
    missingRecipe: 'このレシピはまだ準備中です。',
    categoryLabel: { dinner: '晩ごはん', dessert: 'デザート', snacks: 'おやつ' },
    menuTitle: {
      dinner: '晩ごはんのメニュー',
      dessert: 'デザートのメニュー',
      snacks: 'おやつのメニュー',
    },
    serves: (n) => `${n}人分`,
  },
}

const LanguageContext = createContext({
  lang: 'en',
  setLang: () => {},
  t: STRINGS.en,
})

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState(() => {
    try {
      return localStorage.getItem('lang') === 'ja' ? 'ja' : 'en'
    } catch {
      return 'en'
    }
  })

  useEffect(() => {
    try {
      localStorage.setItem('lang', lang)
    } catch {
      /* ignore */
    }
    document.documentElement.lang = lang
  }, [lang])

  const value = { lang, setLang, t: STRINGS[lang] }
  return (
    <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
  )
}

export function useLang() {
  return useContext(LanguageContext)
}

// The recipe's title in the active language, falling back to English.
export function localizedTitle(recipe, lang) {
  return lang === 'ja' && recipe.titleJa ? recipe.titleJa : recipe.title
}
