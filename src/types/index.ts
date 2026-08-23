export type AppointmentStatus = 
  | 'agendado' 
  | 'confirmado' 
  | 'chegou' 
  | 'em_atendimento' 
  | 'finalizado' 
  | 'cancelado' 
  | 'nao_compareceu';

export type PaymentStatus = 'pago' | 'pendente' | 'atrasado' | 'cancelado';

export type PaymentMethod = 'pix' | 'cartao_credito' | 'cartao_debito' | 'dinheiro' | 'boleto';

export interface Patient {
  id: string;
  name: string;
  phone: string;
  email: string;
  birthDate: string;
  cpf: string;
  createdAt: string;
  lastVisit: string;
  nextAppointment?: string;
  professional?: string;
  notes?: string;
}

export interface Professional {
  id: string;
  name: string;
  specialty: string;
  color: string;
  avatar?: string;
  todayAppointments: number;
  nextAppointment?: string;
  phone: string;
  email: string;
  weeklySchedule: DaySchedule[];
}

export interface DaySchedule {
  day: string;
  available: boolean;
  startTime?: string;
  endTime?: string;
}

export interface Room {
  id: string;
  name: string;
  status: 'disponivel' | 'em_uso' | 'manutencao';
  currentAppointment?: string;
  professional?: string;
  availableUntil?: string;
  todayOccupancy: number;
}

export interface Appointment {
  id: string;
  patientId: string;
  patientName: string;
  professionalId: string;
  professionalName: string;
  professionalColor: string;
  roomId: string;
  roomName: string;
  service: string;
  date: string;
  startTime: string;
  endTime: string;
  duration: number;
  status: AppointmentStatus;
  notes?: string;
  value: number;
}

export interface Billing {
  id: string;
  patientId: string;
  patientName: string;
  service: string;
  dueDate: string;
  value: number;
  paymentMethod?: PaymentMethod;
  status: PaymentStatus;
  paidDate?: string;
}

export interface Notification {
  id: string;
  type: 'info' | 'warning' | 'success';
  message: string;
  time: string;
}

export interface ReceptionPatient {
  appointment: Appointment;
  patient: Patient;
  waitingTime?: number;
  stage: 'agendado' | 'chegou' | 'em_atendimento' | 'finalizado';
}
