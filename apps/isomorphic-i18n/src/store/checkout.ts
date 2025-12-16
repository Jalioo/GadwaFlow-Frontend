import { atom } from 'jotai';
import type { Address } from '@/types';

export const billingAddressAtom = atom<Address | null>(null);
export const shippingAddressAtom = atom<Address | null>(null);
export const orderNoteAtom = atom<string>('');
