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
import openai from './assets/brand-icons/openai.svg'
import php from './assets/brand-icons/php.svg'
import react from './assets/brand-icons/react.svg'
import supabase from './assets/brand-icons/supabase.svg'
import spotify from './assets/brand-icons/spotify.svg'
import tailwindcss from './assets/brand-icons/tailwindcss.svg'
import tiktok from './assets/brand-icons/tiktok.svg'
import typescript from './assets/brand-icons/typescript.svg'
import vite from './assets/brand-icons/vite.svg'
import whatsapp from './assets/brand-icons/whatsapp.svg'

export const techBrandIcons: Record<string, { src: string; color: string; fallbackSrc?: string }> = {
  HTML: { src: html5, color: '#e34f26' },
  CSS: { src: css, color: '#663399' },
  JavaScript: { src: javascript, color: '#f7df1e' },
  TypeScript: { src: typescript, color: '#3178c6' },
  React: { src: react, color: '#61dafb' },
  Vite: { src: vite, color: '#646cff' },
  'Tailwind CSS': { src: tailwindcss, color: '#06b6d4' },
  'Bootstrap 5': { src: 'https://cdn.simpleicons.org/bootstrap/7952B3', color: '#7952b3' },
  Flutter: { src: 'https://cdn.simpleicons.org/flutter/02569B', color: '#02569b' },
  Git: { src: git, color: '#f05032' },
  GitHub: { src: github, color: '#181717' },
  'VS Code': {
    src: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/vscode/vscode-original.svg',
    fallbackSrc: 'https://raw.githubusercontent.com/devicons/devicon/master/icons/vscode/vscode-original.svg',
    color: '#007acc',
  },
  PHP: { src: php, color: '#777bb4' },
  Python: { src: 'https://cdn.simpleicons.org/python/3776AB', color: '#3776ab' },
  Express: { src: express, color: '#000000' },
  'Express.js': { src: express, color: '#000000' },
  Laravel: { src: 'https://cdn.simpleicons.org/laravel/FF2D20', color: '#ff2d20' },
  MySQL: { src: mysql, color: '#00758f' },
  Navicat: { src: navicat, color: '#13a6a6' },
  phpMyAdmin: { src: 'https://cdn.simpleicons.org/phpmyadmin/6C78AF', color: '#6c78af' },
  Supabase: { src: supabase, color: '#3ecf8e' },
  Laragon: { src: 'https://cdn.simpleicons.org/laragon/0E83CD', color: '#0e83cd' },
  Vercel: { src: 'https://cdn.simpleicons.org/vercel/000000', color: '#000000' },
  Figma: { src: 'https://cdn.simpleicons.org/figma/F24E1E', color: '#f24e1e' },
  Canva: {
    src: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/canva/canva-original.svg',
    fallbackSrc: 'https://raw.githubusercontent.com/devicons/devicon/master/icons/canva/canva-original.svg',
    color: '#00c4cc',
  },
  ChatGPT: { src: openai, color: '#74aa9c' },
  Claude: { src: 'https://cdn.simpleicons.org/claude/D97757', color: '#d97757' },
  Gemini: { src: 'https://cdn.simpleicons.org/googlegemini/8E75B2', color: '#8e75b2' },
  'GitHub Copilot': { src: 'https://cdn.simpleicons.org/githubcopilot/000000', color: '#000000' },
}

export const contactBrandIcons: Record<string, { src: string; slug: string; color: string }> = {
  GitHub: { src: github, slug: 'github', color: '#181717' },
  TikTok: { src: tiktok, slug: 'tiktok', color: '#ffffff' },
  Instagram: { src: instagram, slug: 'instagram', color: '#e4405f' },
  Discord: { src: discord, slug: 'discord', color: '#5865f2' },
  WhatsApp: { src: whatsapp, slug: 'whatsapp', color: '#25d366' },
}

export const spotifyBrandLogo = spotify
