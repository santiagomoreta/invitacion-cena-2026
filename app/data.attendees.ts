export interface Attendee {
  id: string;
  name: string;
  confirmed: boolean;
  companions: number;
  comments?: string;
  avatar?: string;
  timestamp?: string;
  role?: string;
}

export const mockAttendees: Attendee[] = [
  {
    id: '1',
    name: 'Diego López',
    confirmed: true,
    companions: 0,
    avatar: 'DL',
    role: 'Co-fundador',
  },
  {
    id: '2',
    name: 'Carlos Mendoza',
    confirmed: true,
    companions: 1,
    avatar: 'CM',
    role: 'Co-fundador',
  },
  {
    id: '3',
    name: 'Manuel Rodríguez',
    confirmed: true,
    companions: 0,
    avatar: 'MR',
  },
  {
    id: '4',
    name: 'Jorge Gutiérrez',
    confirmed: true,
    companions: 1,
    avatar: 'JG',
  },
  {
    id: '5',
    name: 'Andrés Vega',
    confirmed: true,
    companions: 0,
    avatar: 'AV',
  },
  {
    id: '6',
    name: 'Felipe Ortega',
    confirmed: true,
    companions: 2,
    avatar: 'FO',
  },
  {
    id: '7',
    name: 'Ricardo Flores',
    confirmed: true,
    companions: 0,
    avatar: 'RF',
  },
  {
    id: '8',
    name: 'Pablo Sánchez',
    confirmed: true,
    companions: 1,
    avatar: 'PS',
  },
  {
    id: '9',
    name: 'Gustavo Ruiz',
    confirmed: true,
    companions: 0,
    avatar: 'GR',
  },
];
