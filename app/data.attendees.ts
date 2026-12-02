export interface Attendee {
  id: string;
  name: string;
  confirmed: boolean;
  companions: number;
  comments?: string;
  avatar?: string;
  timestamp?: string;
  role?: string;
  country?: string;
  avatarColor?: string;
}

export const ATTENDEES: Attendee[] = [
  {
    id: '1',
    name: 'Diego López',
    confirmed: true,
    companions: 0,
    avatar: 'DL',
    role: 'Co-fundador',
    country: 'Ecuador',
    avatarColor: '#8B7355',
  },
  {
    id: '2',
    name: 'Carlos Mendoza',
    confirmed: true,
    companions: 1,
    avatar: 'CM',
    role: 'Co-fundador',
    country: 'Ecuador',
    avatarColor: '#7A6B5D',
  },
  {
    id: '3',
    name: 'Manuel Rodríguez',
    confirmed: true,
    companions: 0,
    avatar: 'MR',
    country: 'Ecuador',
    avatarColor: '#6B5D4F',
  },
  {
    id: '4',
    name: 'Jorge Gutiérrez',
    confirmed: true,
    companions: 1,
    avatar: 'JG',
    country: 'Ecuador',
    avatarColor: '#8B7355',
  },
  {
    id: '5',
    name: 'Andrés Vega',
    confirmed: true,
    companions: 0,
    avatar: 'AV',
    country: 'Ecuador',
    avatarColor: '#7A6B5D',
  },
  {
    id: '6',
    name: 'Felipe Ortega',
    confirmed: true,
    companions: 2,
    avatar: 'FO',
    country: 'Ecuador',
    avatarColor: '#6B5D4F',
  },
  {
    id: '7',
    name: 'Ricardo Flores',
    confirmed: true,
    companions: 0,
    avatar: 'RF',
    country: 'Ecuador',
    avatarColor: '#8B7355',
  },
  {
    id: '8',
    name: 'Pablo Sánchez',
    confirmed: true,
    companions: 1,
    avatar: 'PS',
    country: 'Ecuador',
    avatarColor: '#7A6B5D',
  },
  {
    id: '9',
    name: 'Gustavo Ruiz',
    confirmed: true,
    companions: 0,
    avatar: 'GR',
    country: 'Ecuador',
    avatarColor: '#6B5D4F',
  },
];

// Mantener por compatibilidad
export const mockAttendees = ATTENDEES;
