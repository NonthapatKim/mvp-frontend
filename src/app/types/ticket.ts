export interface Ticket {
  orderId: string;
  title: string;
  zone: string;
  dateLabel: string;
  dateText: string;
  venue: string;
  type: 'official' | 'resale';
  status: TicketStatus;
  hasEticket: boolean;
  eticketLink?: string;
}

export type TicketStatus = 'completed' | 'shipping' | 'paid' | 'pending' | 'past' | 'cancelled';

export const statusLabels: { [key in TicketStatus]: string } = {
  completed: 'สำเร็จแล้ว',
  shipping: 'กำลังจัดส่ง',
  paid: 'ชำระเงินแล้ว',
  pending: 'รอชำระเงิน',
  past: 'อีเวนต์ที่ผ่านไปแล้ว',
  cancelled: 'ยกเลิก',
};