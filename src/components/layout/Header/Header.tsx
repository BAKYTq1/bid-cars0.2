'use client'

import Link from 'next/link'
import { useState } from 'react'

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [searchType, setSearchType] = useState('Текущие')

  return (
    <header className="bg-white text-gray-800 shadow-sm">

      {/* Основной хедер */}
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center gap-4">

        {/* Логотип */}
        <Link href="/" className="flex items-center gap-2 shrink-0">
          <div className="w-9 h-9 bg-blue-600 rounded-lg flex items-center justify-center">
            <span className="text-white text-lg font-bold">B</span>
          </div>
          <span className="text-xl font-bold text-gray-900 tracking-wide">BIDCARS</span>
        </Link>

        {/* Поиск */}
        <div className="hidden md:flex flex-1 max-w-2xl border border-gray-300 rounded-lg overflow-hidden">
          <select
            value={searchType}
            onChange={e => setSearchType(e.target.value)}
            className="px-3 py-2 text-sm bg-gray-50 border-r border-gray-300 outline-none text-gray-700 cursor-pointer"
          >
            <option>Текущие</option>
            <option>Архив</option>
          </select>
          <input
            type="text"
            placeholder="Поиск по марке, модели, номеру предложения или VIN..."
            className="flex-1 px-4 py-2 text-sm outline-none text-gray-800"
          />
          <button className="px-4 bg-white hover:bg-gray-50 transition border-l border-gray-300">
            <svg className="w-5 h-5 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-4.35-4.35M17 11A6 6 0 1 1 5 11a6 6 0 0 1 12 0z" />
            </svg>
          </button>
        </div>

        {/* Кнопки */}
        <div className="hidden md:flex items-center gap-2 shrink-0 ml-auto">
          <Link
            href="/login"
            className="flex items-center gap-2 text-sm px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition text-gray-700"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 16l-4-4m0 0l4-4m-4 4h14m-5 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h7a3 3 0 013 3v1" />
            </svg>
            Войти
          </Link>
          <Link
            href="/register"
            className="flex items-center gap-2 text-sm px-4 py-2 bg-blue-600 hover:bg-blue-700 rounded-lg text-white transition"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z" />
            </svg>
            Зарегистрироваться
          </Link>
        </div>

        {/* Бургер */}
        <button className="md:hidden text-2xl ml-auto" onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? '✕' : '☰'}
        </button>
      </div>

      {/* Навигация второй строки */}
      <div className="border-t border-gray-200 hidden md:block">
        <div className="max-w-7xl mx-auto px-4">
          <nav className="flex items-center gap-1 text-sm text-gray-600">
            <div className="relative group">
              <button className="flex items-center gap-1 px-3 py-3 hover:text-blue-600 transition font-medium">
                Поиск и ставки
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>
            </div>
            <Link href="/delivery" className="px-3 py-3 hover:text-blue-600 transition">Сроки доставки</Link>
            <Link href="/how-it-works" className="flex items-center gap-1 px-3 py-3 hover:text-blue-600 transition">
              Как это работает
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </Link>
            <Link href="/help" className="px-3 py-3 hover:text-blue-600 transition">Помощь</Link>
            <Link href="/about" className="px-3 py-3 hover:text-blue-600 transition">О нас</Link>
            <Link href="/contacts" className="px-3 py-3 hover:text-blue-600 transition">Контакты</Link>
            <div className="ml-auto flex items-center gap-4 text-gray-500 text-xs">
              <span>Пн-Пт 10:00–22:00 CET</span>
              <span className="flex items-center gap-1 cursor-pointer hover:text-blue-600">
                🇷🇺 Русский
                <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </span>
            </div>
          </nav>
        </div>
      </div>

      {/* Мобильное меню */}
      {menuOpen && (
        <div className="md:hidden bg-white border-t border-gray-200 px-4 py-4 flex flex-col gap-3 text-sm">
          <div className="flex border border-gray-300 rounded-lg overflow-hidden">
            <input
              type="text"
              placeholder="Поиск..."
              className="flex-1 px-4 py-2 outline-none text-gray-800"
            />
            <button className="px-4 bg-gray-50">🔍</button>
          </div>
          <Link href="/catalog" onClick={() => setMenuOpen(false)} className="py-2 text-gray-700 hover:text-blue-600">Каталог</Link>
          <Link href="/how-it-works" onClick={() => setMenuOpen(false)} className="py-2 text-gray-700 hover:text-blue-600">Как это работает</Link>
          <Link href="/help" onClick={() => setMenuOpen(false)} className="py-2 text-gray-700 hover:text-blue-600">Помощь</Link>
          <div className="flex gap-2 pt-2">
            <Link href="/login" className="flex-1 text-center border border-gray-300 rounded-lg py-2 text-gray-700">Войти</Link>
            <Link href="/register" className="flex-1 text-center bg-blue-600 rounded-lg py-2 text-white">Зарегистрироваться</Link>
          </div>
        </div>
      )}
    </header>
  )
}