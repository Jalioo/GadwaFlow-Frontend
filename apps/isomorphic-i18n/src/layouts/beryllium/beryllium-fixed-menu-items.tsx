import { routes } from '@/config/routes';
import { IconType } from 'react-icons/lib';
import {
  PiBellSimpleRinging,
  PiChartLineUp,
  PiCurrencyDollar,
  PiEnvelopeSimpleOpen,
  PiFileText,
  PiFolders,
  PiHouse,
  PiNotePencil,
  PiPackage,
  PiSquaresFour,
  PiUser,
  PiUserGear,
  PiReceipt,
} from 'react-icons/pi';
import { atom } from 'jotai';
import { DUMMY_ID } from '@/config/constants';

export interface SubMenuItemType {
  name: string;
  description?: string;
  href: string;
  badge?: string;
}

export interface ItemType {
  name: string;
  icon: IconType;
  href?: string;
  description?: string;
  badge?: string;
  subMenuItems?: SubMenuItemType[];
}

export interface MenuItemsType {
  id: string;
  name: string;
  title: string;
  icon: IconType;
  menuItems: ItemType[];
}

export const berylliumMenuItems: MenuItemsType[] = [
  {
    id: '1',
    name: 'sidebar-menu-dashboard',
    title: 'sidebar-menu-overview',
    icon: PiHouse,
    menuItems: [
      {
        name: 'sidebar-menu-dashboard',
        href: '/',
        icon: PiFolders,
      },
    ],
  },
  {
    id: '2',
    name: 'sidebar-menu-business',
    title: 'sidebar-menu-business',
    icon: PiCurrencyDollar,
    menuItems: [
      {
        name: 'sidebar-menu-client-list',
        href: routes.client.home,
        icon: PiUser,
      },
      {
        name: 'sidebar-menu-create-client',
        href: routes.client.create,
        icon: PiUser,
      },
      {
        name: 'sidebar-menu-contract-list',
        href: routes.contract.home,
        icon: PiFileText,
      },
      {
        name: 'sidebar-menu-create-contract',
        href: routes.contract.create,
        icon: PiFileText,
      },
    ],
  },
  {
    id: '3',
    name: 'sidebar-menu-finance',
    title: 'sidebar-menu-finance',
    icon: PiReceipt ,
    menuItems: [
      {
        name: 'sidebar-menu-invoice-list',
        href: routes.invoice.home,
        icon: PiSquaresFour,
      },
      {
        name: 'sidebar-menu-create-invoice',
        href: routes.invoice.create,
        icon: PiSquaresFour,
      },
      {
        name: 'sidebar-menu-payment-request-list',
        href: routes.paymentRequest.home,
        icon: PiReceipt ,
      },
      {
        name: 'sidebar-menu-create-payment-request',
        href: routes.paymentRequest.create,
        icon: PiReceipt ,
      },
    ],
  },


  // {
  //   id: '4',
  //   name: 'sidebar-menu-widgets',
  //   title: 'sidebar-menu-widgets',
  //   icon: PiPackage,
  //   menuItems: [
  //     {
  //       name: 'sidebar-menu-cards',
  //       href: routes.widgets.cards,
  //       icon: PiSquaresFour,
  //     },
  //     {
  //       name: 'sidebar-menu-charts',
  //       href: routes.widgets.charts,
  //       icon: PiChartLineUp,
  //     },
  //   ],
  // },
  // {
  //   id: '5',
  //   name: 'sidebar-menu-forms',
  //   title: 'sidebar-menu-forms',
  //   icon: PiNotePencil,
  //   menuItems: [
  //     {
  //       name: 'sidebar-menu-account-settings',
  //       href: routes.forms.profileSettings,
  //       icon: PiUserGear,
  //     },
  //     {
  //       name: 'sidebar-menu-notification-preference',
  //       href: routes.forms.notificationPreference,
  //       icon: PiBellSimpleRinging,
  //     },
  //     {
  //       name: 'sidebar-menu-personal-information',
  //       href: routes.forms.personalInformation,
  //       icon: PiUser,
  //     },
  //     {
  //       name: 'sidebar-menu-newsletter',
  //       href: routes.forms.newsletter,
  //       icon: PiEnvelopeSimpleOpen,
  //     },
  //   ],
  // },
];
export const berylliumMenuItemAtom = atom(berylliumMenuItems[0]);
