import API from '../src/api/axios';
import { Conference, Notification } from '../types';

const INITIAL_CONFERENCES: Conference[] = [
  {
    id: "1",
    name: "International Conference on Machine Learning",
    acronym: "ICML 2026",
    website: "https://icml.cc",
    organizer: "IMLS",
    country: "United States",
    city: "New York",
    venue: "Javits Center",
    researchArea: "Machine Learning",
    startDate: "2026-07-18",
    endDate: "2026-07-24",
    abstractDeadline: "2026-01-29",
    fullPaperDeadline: "2026-02-05",
    acceptanceNotification: "2026-05-01",
    cameraReadyDeadline: "2026-05-15",
    registrationDeadline: "2026-06-15",
    status: "completed",
    notes: "Paper accepted! Camera-ready already submitted.",
    priority: "high",
    isFavorite: true,
  },
  {
    id: "2",
    name: "Neural Information Processing Systems",
    acronym: "NeurIPS 2026",
    website: "https://neurips.cc",
    organizer: "NeurIPS Foundation",
    country: "Canada",
    city: "Vancouver",
    venue: "Vancouver Convention Centre",
    researchArea: "Deep Learning / AI",
    startDate: "2026-12-07",
    endDate: "2026-12-13",
    abstractDeadline: "2026-05-22",
    fullPaperDeadline: "2026-05-29",
    acceptanceNotification: "2026-09-03",
    cameraReadyDeadline: "2026-10-15",
    registrationDeadline: "2026-11-01",
    status: "active",
    notes: "Submitted two papers. Awaiting acceptance decisions on Sep 3.",
    priority: "high",
    isFavorite: true,
  },
  {
    id: "3",
    name: "International Conference on Computer Vision",
    acronym: "ICCV 2026",
    website: "https://iccv2026.thecvf.com",
    organizer: "IEEE / CVF",
    country: "France",
    city: "Paris",
    venue: "Paris Expo Porte de Versailles",
    researchArea: "Computer Vision",
    startDate: "2026-10-11",
    endDate: "2026-10-17",
    abstractDeadline: "2026-03-19",
    fullPaperDeadline: "2026-03-26",
    acceptanceNotification: "2026-07-10",
    cameraReadyDeadline: "2026-08-15",
    registrationDeadline: "2026-09-10",
    status: "active",
    notes: "Acceptance notification coming in 5 days! Check email regularly.",
    priority: "high",
    isFavorite: false,
  },
  {
    id: "4",
    name: "Annual Meeting of the Association for Computational Linguistics",
    acronym: "ACL 2027",
    website: "https://2027.aclweb.org",
    organizer: "ACL",
    country: "Thailand",
    city: "Bangkok",
    venue: "Bangkok Convention Centre",
    researchArea: "Natural Language Processing",
    startDate: "2027-08-02",
    endDate: "2027-08-07",
    abstractDeadline: "2026-12-20",
    fullPaperDeadline: "2026-12-27",
    acceptanceNotification: "2027-03-15",
    cameraReadyDeadline: "2027-04-15",
    registrationDeadline: "2027-05-01",
    status: "upcoming",
    notes: "Plan to submit work on LLM evaluation benchmarks.",
    priority: "medium",
    isFavorite: false,
  },
  {
    id: "5",
    name: "AAAI Conference on Artificial Intelligence",
    acronym: "AAAI 2027",
    website: "https://aaai.org/aaai27",
    organizer: "AAAI",
    country: "United States",
    city: "Washington D.C.",
    venue: "Walter E. Washington Convention Center",
    researchArea: "Artificial Intelligence",
    startDate: "2027-02-22",
    endDate: "2027-03-01",
    abstractDeadline: "2026-08-07",
    fullPaperDeadline: "2026-08-15",
    acceptanceNotification: "2026-11-10",
    cameraReadyDeadline: "2026-12-01",
    registrationDeadline: "2027-01-15",
    status: "upcoming",
    notes: "Strong venue for our robotics and planning research.",
    priority: "medium",
    isFavorite: false,
  },
  {
    id: "6",
    name: "IEEE/CVF Conference on Computer Vision and Pattern Recognition",
    acronym: "CVPR 2027",
    website: "https://cvpr2027.thecvf.com",
    organizer: "IEEE / CVF",
    country: "United States",
    city: "Seattle",
    venue: "Washington State Convention Center",
    researchArea: "Computer Vision",
    startDate: "2027-06-14",
    endDate: "2027-06-20",
    abstractDeadline: "2026-11-05",
    fullPaperDeadline: "2026-11-12",
    acceptanceNotification: "2027-02-28",
    cameraReadyDeadline: "2027-03-25",
    registrationDeadline: "2027-04-20",
    status: "upcoming",
    notes: "Flagship venue for computer vision. Start preparing early.",
    priority: "low",
    isFavorite: false,
  },
];

const INITIAL_NOTIFICATIONS: Notification[] = [
  {
    id: "1",
    title: "ICCV 2026 Acceptance Notification in 5 Days",
    message: "Acceptance decisions for ICCV 2026 are due July 10, 2026. Make sure to check your email and submission portal.",
    timestamp: "2026-07-05T08:00:00Z",
    read: false,
    type: "deadline",
    conferenceId: "3",
  },
  {
    id: "2",
    title: "AAAI 2027 Abstract Deadline in 33 Days",
    message: "The abstract submission deadline for AAAI 2027 is August 7, 2026. Start preparing your submissions now.",
    timestamp: "2026-07-04T09:30:00Z",
    read: false,
    type: "warning",
    conferenceId: "5",
  },
  {
    id: "3",
    title: "ICCV 2026 Camera Ready Due Aug 15",
    message: "If your paper is accepted, camera-ready submission for ICCV 2026 is due August 15, 2026.",
    timestamp: "2026-07-01T08:00:00Z",
    read: false,
    type: "deadline",
    conferenceId: "3",
  },
  {
    id: "4",
    title: "NeurIPS 2026 Submission Confirmed",
    message: "Your full paper submission for NeurIPS 2026 was confirmed on May 29. Await acceptance on September 3.",
    timestamp: "2026-05-29T14:22:00Z",
    read: true,
    type: "info",
    conferenceId: "2",
  },
  {
    id: "5",
    title: "ICML 2026 — Paper Accepted!",
    message: "Congratulations! Your paper 'Diffusion Models for Scientific Discovery' was accepted to ICML 2026.",
    timestamp: "2026-05-01T11:15:00Z",
    read: true,
    type: "acceptance",
    conferenceId: "1",
  },
  {
    id: "6",
    title: "NeurIPS 2026 Abstract Submitted",
    message: "Abstract submission for NeurIPS 2026 deadline (May 22) passed. Your abstract was submitted successfully.",
    timestamp: "2026-05-22T23:59:00Z",
    read: true,
    type: "info",
    conferenceId: "2",
  },
];

export const conferenceService = {
  getConferences(): Conference[] {
    const data = localStorage.getItem('conferences');
    if (!data) {
      localStorage.setItem('conferences', JSON.stringify(INITIAL_CONFERENCES));
      return INITIAL_CONFERENCES;
    }
    try {
      return JSON.parse(data);
    } catch {
      return INITIAL_CONFERENCES;
    }
  },

  saveConferences(conferences: Conference[]): void {
    localStorage.setItem('conferences', JSON.stringify(conferences));
  },

  getNotifications(): Notification[] {
    const data = localStorage.getItem('notifications');
    if (!data) {
      localStorage.setItem('notifications', JSON.stringify(INITIAL_NOTIFICATIONS));
      return INITIAL_NOTIFICATIONS;
    }
    try {
      return JSON.parse(data);
    } catch {
      return INITIAL_NOTIFICATIONS;
    }
  },

  saveNotifications(notifications: Notification[]): void {
    localStorage.setItem('notifications', JSON.stringify(notifications));
  },

  async syncWithBackend(): Promise<void> {
    try {
      const res = await API.get('/conferences');
      if (Array.isArray(res.data) && res.data.length > 0) {
        localStorage.setItem('conferences', JSON.stringify(res.data));
      }
    } catch {
      // Ignore API errors and continue with LocalStorage
    }
  },
};
