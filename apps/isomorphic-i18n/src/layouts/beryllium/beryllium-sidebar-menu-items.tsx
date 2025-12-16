import { routes } from '@/config/routes';
import {
  PiSquaresFour,
  PiUser,
  PiFileText,
  PiFolders,
  PiReceipt,
} from 'react-icons/pi';

// Note: do not add href in the label object, it is rendering as label
export const berylliumSidebarMenuItems = [
  // label start
  {
    name: 'sidebar-menu-overview',
  },
  // label end
  {
    name: 'sidebar-menu-dashboard',
    href: '/',
    icon: <PiFolders />,
  },
  {
    name: 'sidebar-menu-business',
  },
  {
    name: 'sidebar-menu-client-list',
    href: routes.client.home,
    icon: <PiUser />,
  },
  {
    name: 'sidebar-menu-create-client',
    href: routes.client.create,
    icon: <PiUser />,
  },
  {
    name: 'sidebar-menu-contract-list',
    href: routes.contract.home,
    icon: <PiFileText />,
  },
  {
    name: 'sidebar-menu-create-contract',
    href: routes.contract.create,
    icon: <PiFileText />,
  },

  {
    name: 'sidebar-menu-finance',
  },
    {
    name: 'sidebar-menu-invoice-list',
    href: routes.invoice.home,
    icon: <PiSquaresFour />,
  },
  {
    name: 'sidebar-menu-create-invoice',
    href: routes.invoice.create,
    icon: <PiSquaresFour />,
  },
  {
    name: 'sidebar-menu-payment-request-list',
    href: routes.paymentRequest.home,
    icon: <PiReceipt />,
  },
  {
    name: 'sidebar-menu-create-payment-request',
    href: routes.paymentRequest.create,
    icon: <PiReceipt />,
  },






  // // label start
  // {
  //   name: 'Widgets',
  // },
  // // label end
  // {
  //   name: 'Cards',
  //   href: routes.widgets.cards,
  //   icon: <PiSquaresFour />,
  // },
  // {
  //   name: 'Charts',
  //   href: routes.widgets.charts,
  //   icon: <PiChartLineUp />,
  // },
  // // label start
  // {
  //   name: 'Forms',
  // },
  // // label end
  // {
  //   name: 'Account Settings',
  //   href: routes.forms.profileSettings,
  //   icon: <PiUserGear />,
  // },
  // {
  //   name: 'Notification Preference',
  //   href: routes.forms.notificationPreference,
  //   icon: <PiBellSimpleRinging />,
  // },
  // {
  //   name: 'Personal Information',
  //   href: routes.forms.personalInformation,
  //   icon: <PiUser />,
  // },
  // {
  //   name: 'Newsletter',
  //   href: routes.forms.newsletter,
  //   icon: <PiEnvelopeSimpleOpen />,
  // }
];
