import type { LucideIcon } from 'lucide-react';
import {
  Printer,
  CreditCard,
  Flag,
  FileText,
  BookOpen,
  PenTool,
} from 'lucide-react';

export const BUSINESS = {
  nameBn: 'আছিয়া প্রেস',
  nameEn: 'Achia Press',
  addressBn: '২৪, বেনী বাবু রোড, খুলনা',
  phoneDisplay: '01711271896',
  phoneTel: '01711271896',
  email: 'achiacomputer@gmail.com',
  whatsapp: '8801711271896',
  whatsappUrl: 'https://wa.me/8801711271896',
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=24+Beni+Babu+Road+Khulna+Bangladesh',
  facebookUrl: 'https://www.facebook.com/achiapresskhulna',
} as const;

export interface Service {
  icon: LucideIcon;
  titleBn: string;
  titleEn: string;
  descBn: string;
  descEn: string;
  features: string[];
}

export const SERVICES: Service[] = [
  {
    icon: Printer,
    titleBn: 'ডিজিটাল ও অফসেট প্রিন্টিং',
    titleEn: 'Digital & Offset Printing',
    descBn: 'উচ্চমানের ডিজিটাল এবং অফসেট প্রিন্টিং — ছোট বা বড় যেকোনো পরিমাণে।',
    descEn: 'High-quality digital & offset printing in any quantity.',
    features: ['ফুল কালার প্রিন্ট', 'অফসেট মেশিন', 'দ্রুত ডেলিভারি'],
  },
  {
    icon: CreditCard,
    titleBn: 'ভিজিটিং কার্ড ও আইডি কার্ড',
    titleEn: 'Visiting Cards & ID Cards',
    descBn: 'প্রিমিয়াম ভিজিটিং কার্ড, আইডি কার্ড ও ল্যামিনেশন সেবা।',
    descEn: 'Premium visiting cards, ID cards & lamination.',
    features: ['ম্যাট/গ্লসি ফিনিশ', 'ল্যামিনেশন', 'কাস্টম ডিজাইন'],
  },
  {
    icon: Flag,
    titleBn: 'ব্যানার, ফেস্টুন ও এক্স-স্ট্যান্ড',
    titleEn: 'Banners, Festoons & X-Stands',
    descBn: 'বিজ্ঞাপনের জন্য ব্যানার, ফেস্টুন, এক্স-স্ট্যান্ড ও ফ্লেক্স প্রিন্টিং।',
    descEn: 'Banners, festoons, X-stands & flex printing for advertising.',
    features: ['ওয়েদারপ্রুফ', 'হাই-রেজোলিউশন', 'যেকোনো সাইজ'],
  },
  {
    icon: FileText,
    titleBn: 'ক্যাশ মেমো, চালান ও প্যাড',
    titleEn: 'Cash Memos, Chalan & Pads',
    descBn: 'ব্যবসার জন্য ক্যাশ মেমো, চালান, ভাউচার ও বিল বই তৈরি।',
    descEn: 'Cash memos, challans, vouchers & bill books for business.',
    features: ['নম্বরযুক্ত সিরিয়াল', 'কাস্টম লোগো', 'এনসিবি কপি'],
  },
  {
    icon: BookOpen,
    titleBn: 'বইয়ের কভার, লিফলেট ও ম্যাগাজিন',
    titleEn: 'Book Covers, Leaflets & Magazines',
    descBn: 'বইয়ের কভার, লিফলেট, ব্রোশিওর ও ম্যাগাজিন প্রিন্টিং ও বাঁধাই।',
    descEn: 'Book covers, leaflets, brochures & magazine printing & binding.',
    features: ['সিলেক্ট প্রিন্ট', 'বাঁধাই সেবা', 'কালার কভার'],
  },
  {
    icon: PenTool,
    titleBn: 'কম্পিউটার গ্রাফিক্স ও ডিজাইন',
    titleEn: 'Computer Graphics & Design',
    descBn: 'যেকোনো প্রিন্টিং উপাদানের জন্য প্রফেশনাল গ্রাফিক্স ডিজাইন সেবা।',
    descEn: 'Professional graphic design for any print material.',
    features: ['লোগো ডিজাইন', 'লেআউট', 'ফাইনাল প্রিন্ট-রেডি'],
  },
];

export interface Stat {
  value: string;
  labelBn: string;
  labelEn: string;
}

export const STATS: Stat[] = [
  { value: '১০+', labelBn: 'বছরের অভিজ্ঞতা', labelEn: 'Years Experience' },
  { value: '২০,০০০+', labelBn: 'গ্রাহক', labelEn: 'Customers' },
  { value: '১৯,৯০০+', labelBn: 'সন্তুষ্ট গ্রাহক', labelEn: 'Satisfied Clients' },
  { value: '১০০%', labelBn: 'মানের নিশ্চয়তা', labelEn: 'Quality Guaranteed' },
];

export interface Feature {
  icon: LucideIcon;
  titleBn: string;
  titleEn: string;
  descBn: string;
}

export const FEATURES: Feature[] = [
  {
    icon: Printer,
    titleBn: 'আধুনিক প্রিন্টিং মেশিন',
    titleEn: 'Modern Printing Machines',
    descBn: 'আন্তর্জাতিক মানের ডিজিটাল ও অফসেট মেশিনে নিখুঁত প্রিন্ট।',
  },
  {
    icon: FileText,
    titleBn: 'দ্রুত ডেলিভারি',
    titleEn: 'Fast Delivery',
    descBn: 'জরুরি কাজে দ্রুততম সময়ে ডেলিভারি নিশ্চিত।',
  },
  {
    icon: BookOpen,
    titleBn: 'সাশ্রয়ী মূল্য',
    titleEn: 'Affordable Pricing',
    descBn: 'সেরা মানের প্রিন্টিং সেবা সবচেয়ে সাশ্রয়ী দামে।',
  },
  {
    icon: PenTool,
    titleBn: 'প্রফেশনাল ডিজাইন',
    titleEn: 'Professional Design',
    descBn: 'অভিজ্ঞ ডিজাইনারদের তত্ত্বাবধানে আকর্ষণীয় ডিজাইন।',
  },
];
