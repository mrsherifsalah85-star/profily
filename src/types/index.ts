export interface Teacher {
  id: string;
  email: string;
  username: string;
  name: string;
  bio: string;
  avatar: string;
  coverImage: string;
  phone: string;
  whatsappNumber: string;
  socialLinks: {
    whatsapp?: string;
    telegram?: string;
    tiktok?: string;
    youtube?: string;
    facebook?: string;
    instagram?: string;
  };
  isBookingOpen: boolean;
  bookingTitle: string;
  bookingFormFields: {
    id: string;
    label: string;
    type: string;
    required: boolean;
    options?: string[];
    placeholder?: string;
    order: number;
  }[];
  autoReplyMessage: string;
  sections: {
    id: string;
    title: string;
    type: string;
    content: string;
    isActive: boolean;
    order: number;
  }[];
  theme: string;
  createdAt: Date;
  updatedAt: Date;
}

export type OrderStatus = 'new' | 'pending' | 'confirmed' | 'completed' | 'cancelled';

export interface Order {
  id: string;
  teacherId: string;
  customerName: string;
  customerPhone: string;
  customerEmail?: string;
  subject: string;
  bookingType: string;
  introVideoUrl?: string;
  message?: string;
  status: OrderStatus;
  createdAt: Date;
  updatedAt: Date;
}
