export interface InvitationData {
  guestName: string;
  restaurantName: string;
  roomNumber: string;
  pax: number;
  date: string;
  perks: string;
  address: string;
  phone: string;
}

export enum AppState {
  CLOSED = 'CLOSED',
  OPENING = 'OPENING',
  OPEN = 'OPEN',
}