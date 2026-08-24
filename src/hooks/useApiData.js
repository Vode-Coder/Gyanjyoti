import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { api } from '../lib/api';

// Static fallback data imports in case API server is starting
import { departments as initialDepartments } from '../data/departments';
import { faculty as initialFaculty } from '../data/faculty';
import { clubs as initialClubs } from '../data/clubs';
import { events as initialEvents } from '../data/events';
import { rooms as initialRooms } from '../data/rooms';
import { books as initialBooks } from '../data/library';
import { notices as initialNotices } from '../data/notices';
import { achievements as initialAchievements } from '../data/achievements';
import { alumni as initialAlumni } from '../data/alumni';
import { galleryMedia as initialGallery } from '../data/gallery';

export function useDepartments() {
  return useQuery({
    queryKey: ['departments'],
    queryFn: async () => {
      const res = await api.get('/departments');
      return res.data;
    },
    placeholderData: initialDepartments,
  });
}

export function useFaculty(departmentId = null, search = '') {
  return useQuery({
    queryKey: ['faculty', departmentId, search],
    queryFn: async () => {
      const params = {};
      if (departmentId) params.departmentId = departmentId;
      if (search) params.search = search;
      const res = await api.get('/faculty', { params });
      return res.data;
    },
    placeholderData: initialFaculty,
  });
}

export function useClubs() {
  return useQuery({
    queryKey: ['clubs'],
    queryFn: async () => {
      const res = await api.get('/clubs');
      return res.data;
    },
    placeholderData: initialClubs,
  });
}

export function useEvents(category = null, search = '') {
  return useQuery({
    queryKey: ['events', category, search],
    queryFn: async () => {
      const params = {};
      if (category) params.category = category;
      if (search) params.search = search;
      const res = await api.get('/events', { params });
      return res.data;
    },
    placeholderData: initialEvents,
  });
}

export function useEventRegistration() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({ eventId, name, email, branch, year, phone }) => {
      const res = await api.post(`/events/${eventId}/register`, { name, email, branch, year, phone });
      return res.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['events'] });
    },
  });
}

export function useRooms() {
  return useQuery({
    queryKey: ['rooms'],
    queryFn: async () => {
      const res = await api.get('/rooms');
      return res.data;
    },
    placeholderData: initialRooms,
  });
}

export function useRoomBooking() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({ roomId, date, startTime, endTime, bookedBy, purpose }) => {
      const res = await api.post(`/rooms/${roomId}/book`, { date, startTime, endTime, bookedBy, purpose });
      return res.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['rooms'] });
    },
  });
}

export function useLibrary(search = '', subject = '', type = '') {
  return useQuery({
    queryKey: ['library', search, subject, type],
    queryFn: async () => {
      const params = {};
      if (search) params.search = search;
      if (subject) params.subject = subject;
      if (type) params.type = type;
      const res = await api.get('/library', { params });
      return res.data;
    },
    placeholderData: initialBooks,
  });
}

export function useBorrowBook() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({ bookId, userName, userEmail }) => {
      const res = await api.post(`/library/${bookId}/borrow`, { userName, userEmail });
      return res.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['library'] });
    },
  });
}

export function useNotices(category = null, search = '') {
  return useQuery({
    queryKey: ['notices', category, search],
    queryFn: async () => {
      const params = {};
      if (category) params.category = category;
      if (search) params.search = search;
      const res = await api.get('/notices', { params });
      return res.data;
    },
    placeholderData: initialNotices,
  });
}

export function useAchievements() {
  return useQuery({
    queryKey: ['achievements'],
    queryFn: async () => {
      const res = await api.get('/achievements');
      return res.data;
    },
    placeholderData: initialAchievements,
  });
}

export function useAlumni() {
  return useQuery({
    queryKey: ['alumni'],
    queryFn: async () => {
      const res = await api.get('/alumni');
      return res.data;
    },
    placeholderData: initialAlumni,
  });
}

export function useGallery(category = null) {
  return useQuery({
    queryKey: ['gallery', category],
    queryFn: async () => {
      const params = {};
      if (category) params.category = category;
      const res = await api.get('/gallery', { params });
      return res.data;
    },
    placeholderData: initialGallery,
  });
}
