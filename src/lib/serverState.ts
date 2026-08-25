import {
  CandidateProfile,
  ChatMessage,
  Notification,
  ProjectRequirement,
  Squad,
  SquadInvitation,
} from '@/types';
import { INITIAL_CANDIDATES, INITIAL_PROJECT, DEMO_PROJECTS } from './mockData';
import {
  CURRENT_USER,
  INITIAL_INVITATIONS,
  INITIAL_MESSAGES,
  INITIAL_NOTIFICATIONS,
  INITIAL_SQUADS,
} from './store';

// Global singleton in Node environment for hot-reload persistence
interface ServerStorage {
  candidates: CandidateProfile[];
  projects: ProjectRequirement[];
  squads: Squad[];
  invitations: SquadInvitation[];
  messages: ChatMessage[];
  notifications: Notification[];
}

declare global {
  // eslint-disable-next-line no-var
  var __projectMatchStore: ServerStorage | undefined;
}

function getStore(): ServerStorage {
  if (!global.__projectMatchStore) {
    global.__projectMatchStore = {
      candidates: [...INITIAL_CANDIDATES],
      projects: [...DEMO_PROJECTS],
      squads: [...INITIAL_SQUADS],
      invitations: [...INITIAL_INVITATIONS],
      messages: [...INITIAL_MESSAGES],
      notifications: [...INITIAL_NOTIFICATIONS],
    };
  }
  return global.__projectMatchStore;
}

export const serverState = {
  getCandidates: () => getStore().candidates,
  getCandidateById: (id: string) => {
    if (id === 'user-self') return CURRENT_USER;
    return getStore().candidates.find((c) => c.id === id);
  },

  getProjects: () => getStore().projects,
  getProjectById: (id: string) => getStore().projects.find((p) => p.id === id),
  addProject: (project: ProjectRequirement) => {
    getStore().projects.unshift(project);
    return project;
  },

  getSquads: () => getStore().squads,
  getSquadById: (id: string) => getStore().squads.find((s) => s.id === id),
  createSquad: (squad: Squad) => {
    getStore().squads.unshift(squad);
    return squad;
  },
  updateSquad: (squad: Squad) => {
    const store = getStore();
    const index = store.squads.findIndex((s) => s.id === squad.id);
    if (index !== -1) {
      store.squads[index] = squad;
    } else {
      store.squads.push(squad);
    }
    return squad;
  },

  getInvitations: () => getStore().invitations,
  getInvitationsBySquad: (squadId: string) =>
    getStore().invitations.filter((inv) => inv.squadId === squadId),
  getInvitationById: (id: string) => getStore().invitations.find((i) => i.id === id),
  addInvitation: (invitation: SquadInvitation) => {
    getStore().invitations.unshift(invitation);
    return invitation;
  },
  updateInvitation: (invitation: SquadInvitation) => {
    const store = getStore();
    const index = store.invitations.findIndex((i) => i.id === invitation.id);
    if (index !== -1) {
      store.invitations[index] = invitation;
    }
    return invitation;
  },

  getMessages: (squadId?: string) => {
    const msgs = getStore().messages;
    return squadId ? msgs.filter((m) => m.squadId === squadId) : msgs;
  },
  addMessage: (message: ChatMessage) => {
    getStore().messages.push(message);
    return message;
  },

  getNotifications: () => getStore().notifications,
  addNotification: (notification: Notification) => {
    getStore().notifications.unshift(notification);
    return notification;
  },
  markNotificationRead: (id: string) => {
    const notif = getStore().notifications.find((n) => n.id === id);
    if (notif) notif.read = true;
  },
};
