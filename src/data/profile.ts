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

const base = import.meta.env.BASE_URL;

export const PROFILE = {
  name: 'Beforov',
  pronouns: 'he/him',
  about: 'I like tinkering with hardware.',
  quote: 'Let it be.',
  avatarSrc: `${base}assets/aistudio/elfgifu_7e6573ac.jpg`,
  avatarAlt: 'Beforov',
  favColor: '#ffffff',
  favMusic: 'scenecore',
  os: 'Void Linux x86_64',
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
      src: `${base}assets/gifs/voidlinux.gif`,
      alt: 'Void Linux',
      href: 'https://voidlinux.org',
    },
    {
      src: `${base}assets/gifs/80s.gif`,
      alt: 'I love the 1980s',
    },
    {
      src: `${base}assets/gifs/c64ik.gif`,
      alt: 'Commodore 64',
    },
    {
      src: `${base}assets/gifs/amd_powered.gif`,
      alt: 'Powered by AMD',
    },
    {
      src: `${base}assets/gifs/gnu-linux.gif`,
      alt: 'Made on GNU/Linux',
    },
    {
      src: `${base}assets/gifs/neovim.gif`,
      alt: 'Made with Neovim',
      href: 'https://neovim.io',
    },
    {
      src: `${base}assets/gifs/vim.gif`,
      alt: 'Edited with Vim',
    },
    {
      src: `${base}assets/gifs/powered-cpp.gif`,
      alt: 'C++',
    },
    {
      src: `${base}assets/gifs/github.gif`,
      alt: 'GitHub',
      href: 'https://github.com/before-sys',
    },
    {
      src: `${base}assets/gifs/ribboncable.gif`,
      alt: 'Hardware',
    },
    {
      src: `${base}assets/gifs/machine_cat.gif`,
      alt: 'machine_cat.exe',
    },
    {
      src: `${base}assets/gifs/linuxnow2.gif`,
      alt: 'Linux Now! 2.0',
    },
    {
      src: `${base}assets/gifs/hackerpowered.gif`,
      alt: 'Hacker Powered',
    },
    {
      src: `${base}assets/gifs/bbs_face.gif`,
      alt: 'BBS',
    },
  ] as WebButton[],
};
