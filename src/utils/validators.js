import { z } from 'zod';

export const loginSchema = z.object({
  email: z.string().email('Неверный email'),
  password: z.string().min(6, 'Пароль минимум 6 символов'),
});

export const registerSchema = z.object({
  name: z.string().min(2, 'Имя минимум 2 символа'),
  email: z.string().email('Неверный email'),
  password: z.string().min(6, 'Пароль минимум 6 символов'),
});

export const profileSchema = z.object({
  name: z.string().min(2, 'Имя минимум 2 символа'),
  email: z.string().email('Неверный email'),
  password: z
    .string()
    .min(6, 'Пароль минимум 6 символов')
    .optional()
    .or(z.literal('')),
});

export const appointmentSchema = z.object({
  date: z.string().min(1, 'Выберите дату'),
  time: z.string().min(1, 'Выберите время'),
});

export const serviceSchema = z.object({
  name: z.string().min(1, 'Введите название услуги'),
  price: z.number({
    invalid_type_error: 'Цена должна быть числом',
  }).positive('Цена должна быть больше 0'),
  duration: z.number({
    invalid_type_error: 'Длительность должна быть числом',
  }).positive('Длительность должна быть больше 0'),
  description: z.string().optional(),
});

export const reviewSchema = z.object({
  text: z.string().min(10, 'Отзыв минимум 10 символов'),
  rating: z.number({
    invalid_type_error: 'Рейтинг должен быть числом',
  }).min(1, 'Минимум 1').max(5, 'Максимум 5'),
});

export const settingsSchema = z.object({
  workStart: z
    .string()
    .regex(/^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$/, 'Неверный формат времени'),
  workEnd: z
    .string()
    .regex(/^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$/, 'Неверный формат времени'),
  slotInterval: z.number({
    invalid_type_error: 'Интервал должен быть числом',
  }).min(15, 'Минимум 15 минут').max(120, 'Максимум 120 минут'),
});

export const masterSchema = z.object({
  name: z.string().min(2, 'Введите ФИО мастера'),
  specialty: z.string().min(2, 'Введите специализацию'),
  experience: z.number({
    invalid_type_error: 'Опыт должен быть числом',
  }).min(0, 'Опыт не может быть меньше 0'),
  rating: z.number({
    invalid_type_error: 'Рейтинг должен быть числом',
  }).min(0, 'Минимум 0').max(5, 'Максимум 5'),
  photo: z.string().url('Введите корректную ссылку на фото'),
});

export const userSchema = z.object({
  name: z.string().min(2, 'Имя минимум 2 символа'),
  email: z.string().email('Неверный email'),
  password: z.string().min(6, 'Пароль минимум 6 символов'),
  role: z.enum(['user', 'admin']),
});