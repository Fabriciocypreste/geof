/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Service {
  id: string;
  title: string;
  description: string;
  longDescription?: string;
  iconName: string; // Used to dynamically map Lucide icons
  features: string[];
}

export interface Project {
  id: string;
  title: string;
  category: string;
  location: string;
  description: string;
  client?: string;
  date?: string;
  specs: { label: string; value: string }[];
  imageUrl: string;
}

export interface ProposalRequest {
  fullName: string;
  phone: string;
  email: string;
  propertyAddress: string;
  projectType: string;
  estimatedBudget: string;
  projectDescription: string;
  preferredContact: 'phone' | 'email' | 'any';
}

export interface Testimonial {
  id: string;
  author: string;
  role: string;
  location: string;
  content: string;
  rating: number;
  projectType: string;
}

export interface FaqItem {
  id: string;
  category: string;
  question: string;
  answer: string;
}

