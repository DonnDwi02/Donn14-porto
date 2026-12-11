import css from './assets/brand-icons/css.svg'
import discord from './assets/brand-icons/discord.svg'
import express from './assets/brand-icons/express.svg'
import git from './assets/brand-icons/git.svg'
import github from './assets/brand-icons/github.svg'
import html5 from './assets/brand-icons/html5.svg'
import instagram from './assets/brand-icons/instagram.svg'
import javascript from './assets/brand-icons/javascript.svg'
import mysql from './assets/brand-icons/mysql.svg'
import navicat from './assets/brand-icons/navicat.svg'
import php from './assets/brand-icons/php.svg'
import react from './assets/brand-icons/react.svg'
import supabase from './assets/brand-icons/supabase.svg'
import spotify from './assets/brand-icons/spotify.svg'
import tailwindcss from './assets/brand-icons/tailwindcss.svg'
import tiktok from './assets/brand-icons/tiktok.svg'
import typescript from './assets/brand-icons/typescript.svg'
import vite from './assets/brand-icons/vite.svg'
import whatsapp from './assets/brand-icons/whatsapp.svg'

export const techBrandIcons: Record<string, { src: string; color: string }> = {
  HTML: { src: html5, color: '#e34f26' },
  CSS: { src: css, color: '#663399' },
  JavaScript: { src: javascript, color: '#f7df1e' },
  TypeScript: { src: typescript, color: '#3178c6' },
  React: { src: react, color: '#61dafb' },
  Vite: { src: vite, color: '#646cff' },
  'Tailwind CSS': { src: tailwindcss, color: '#06b6d4' },
  Git: { src: git, color: '#f05032' },
  GitHub: { src: github, color: '#181717' },
  PHP: { src: php, color: '#777bb4' },
  Express: { src: express, color: '#000000' },
  MySQL: { src: mysql, color: '#00758f' },
  Navicat: { src: navicat, color: '#13a6a6' },
  Supabase: { src: supabase, color: '#3ecf8e' },
}

export const contactBrandIcons: Record<string, { src: string; slug: string; color: string }> = {
  GitHub: { src: github, slug: 'github', color: '#181717' },
  TikTok: { src: tiktok, slug: 'tiktok', color: '#ffffff' },
  Instagram: { src: instagram, slug: 'instagram', color: '#e4405f' },
  Discord: { src: discord, slug: 'discord', color: '#5865f2' },
  WhatsApp: { src: whatsapp, slug: 'whatsapp', color: '#25d366' },
}

export const spotifyBrandLogo = spotify
