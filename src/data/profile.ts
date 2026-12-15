export interface SocialLink {
  label: string;
  handle: string;
  url: string;
}

export interface WebButton {
  src: string;
  alt: string;
  href?: string;
  width?: number;
  height?: number;
}

export const PROFILE = {
  name: 'Beforov',
  pronouns: 'he/him',
  about: 'I like tinkering with hardware.',
  quote: 'Let it be.',
  avatarSrc: '/assets/aistudio/elfgifu_7e6573ac.jpg',
  avatarAlt: 'Beforov',
  favColor: '#ffffff',
  favMusic: 'scenecore',
  os: 'Gentoo Linux x86_64',
  kernel: 'Custom monolithic',
  wm: 'Umbriel',
  shell: 'Zsh',
  editor: 'Neovim',
  languages: 'C++, Zig, Rust',
  hobbies: 'Soldering, Development',
  setup: {
    machine: 'Lenovo IdeaPad 3',
    cpu: 'AMD Ryzen 5 5500U',
    ram: '8 GB DDR4',
  },
  socials: [
    {
      label: 'Telegram',
      handle: 't.me/kernelpanic_us',
      url: 'https://t.me/kernelpanic_us',
    },
    {
      label: 'GitHub',
      handle: 'github.com/before-sys',
      url: 'https://github.com/before-sys',
    },
    {
      label: 'Codeberg',
      handle: 'codeberg.org/IsThatBeforov',
      url: 'https://codeberg.org/IsThatBeforov',
    },
  ] satisfies SocialLink[],
  buttons: [
    {
      src: '/assets/gifs/gentoo-badge.png',
      alt: 'Gentoo Linux',
      href: 'https://www.gentoo.org',
      width: 80,
      height: 15,
    },
    {
      src: '/assets/gifs/amd_powered.gif',
      alt: 'Powered by AMD',
    },
    {
      src: '/assets/gifs/gnu-linux.gif',
      alt: 'Made on GNU/Linux',
    },
    {
      src: '/assets/gifs/neovim.gif',
      alt: 'Made with Neovim',
      href: 'https://neovim.io',
    },
    {
      src: '/assets/gifs/vim.gif',
      alt: 'Edited with Vim',
    },
    {
      src: '/assets/gifs/powered-cpp.gif',
      alt: 'C++',
    },
    {
      src: '/assets/gifs/github.gif',
      alt: 'GitHub',
      href: 'https://github.com/before-sys',
    },
    {
      src: '/assets/gifs/ribboncable.gif',
      alt: 'Hardware',
    },
    {
      src: '/assets/gifs/machine_cat.gif',
      alt: 'machine_cat.exe',
    },
    {
      src: '/assets/gifs/linuxnow2.gif',
      alt: 'Linux Now! 2.0',
    },
    {
      src: '/assets/gifs/hackerpowered.gif',
      alt: 'Hacker Powered',
    },
  ] satisfies WebButton[],
};
