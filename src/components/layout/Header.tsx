// src/components/layout/Header.tsx

import { getHeaderMenu } from '@/lib/api';
import Navbar from './Navbar';
import { MenuItem } from '@/lib/types';

// Fallback do menu
const fallbackMenuItems: MenuItem[] = [
  { id: 'home', label: 'Início', path: '/', parentId: null, children: [] },
  { id: 'quemsomos', label: 'Quem Somos', path: '/quem-somos', parentId: null, children: [] },
  { id: 'servicos', label: 'Serviços', path: '/servicos', parentId: null, children: [] },
  { id: 'esc', label: 'O que é uma ESC?', path: '/foco-em-esc', parentId: null, children: [] },
  { id: 'blog', label: 'Blog', path: '/blog', parentId: null, children: [] },
];

type RawMenuItem = {
  id: string;
  label: string;
  path: string;
  parentId: string | null;
  childItems?: { nodes: RawMenuItem[] };
};

type MenuApiResponse = {
  menu: {
    menuItems: {
      nodes: RawMenuItem[];
    };
  };
};

export default async function Header() {
  let menuItems: MenuItem[] = fallbackMenuItems;

  try {
    const data: MenuApiResponse = await getHeaderMenu('primary');
    const apiMenuItemsRaw = data?.menu?.menuItems?.nodes;

    if (apiMenuItemsRaw && apiMenuItemsRaw.length > 0) {
      const apiMenuItems = apiMenuItemsRaw
        .filter(item => !item.parentId)
        .map((item: RawMenuItem): MenuItem => ({
          id: item.id,
          label: item.label,
          path: item.path,
          parentId: item.parentId,
          children: item.childItems?.nodes?.map((child): MenuItem => ({
            id: child.id,
            label: child.label,
            path: child.path,
            parentId: child.parentId,
            children: [],
          })) || [],
        }));

      if (apiMenuItems.length > 0) {
        if (!apiMenuItems.some(item => item.path === '/foco-em-esc')) {
          apiMenuItems.splice(3, 0, { id: 'esc', label: 'O que é uma ESC?', path: '/foco-em-esc', parentId: null, children: [] });
        }
        menuItems = apiMenuItems;
      }
    }
  } catch (error) {
    console.error("Falha ao buscar menu da API, usando menu de fallback. Erro:", error);
  }

  return (
    <header className="w-full bg-white/90 backdrop-blur-sm border-b border-gray-200 shadow-md sticky top-0 z-50">
      <Navbar menuItems={menuItems} />
    </header>
  );
}
