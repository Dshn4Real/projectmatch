'use client';

import React, { createContext, useContext, useEffect, useState } from 'react';
import {
  CandidateProfile,
  ChatMessage,
  Notification,
  ProjectRequirement,
  Squad,
  SquadInvitation,
} from '@/types';
import { INITIAL_CANDIDATES, INITIAL_PROJECT, DEMO_PROJECTS } from '@/lib/mockData';
import {
  CURRENT_USER,
  INITIAL_INVITATIONS,
  INITIAL_MESSAGES,
  INITIAL_NOTIFICATIONS,
  INITIAL_SQUADS,
  getStoredData,
  setStoredData,
} from '@/lib/store';
import { rankCandidatesForProject } from '@/lib/matchEngine';

interface StoreContextType {
  currentUser: CandidateProfile;
  projects: ProjectRequirement[];
  activeProject: ProjectRequirement;
  candidates: (CandidateProfile & { matchScore?: number })[];
  passedCandidateIds: string[];
  invitedCandidateIds: string[];
  squads: Squad[];
  activeSquad: Squad | null;
  invitations: SquadInvitation[];
  messages: ChatMessage[];
  notifications: Notification[];
  unreadCount: number;
  setActiveProject: (project: ProjectRequirement) => void;
  createProject: (project: Omit<ProjectRequirement, 'id' | 'createdAt'>) => ProjectRequirement;
  passCandidate: (candidateId: string) => void;
  inviteCandidate: (candidateId: string, roleOffered?: string) => Promise<boolean>;
  respondToInvitation: (invitationId: string, response: 'accepted' | 'declined') => Promise<void>;
  sendMessage: (squadId: string, message: string) => Promise<void>;
  markNotificationsAsRead: () => void;
  finalizeSquad: (squadId: string) => void;
  resetDiscoverDeck: () => void;
  /** Presenter-only demo helpers — simulate roster changes without the invite/accept flow. */
  demoAddSquadMember: (squadId: string, candidateId: string) => void;
  demoRemoveSquadMember: (squadId: string, candidateId: string) => void;
  demoResetSquad: (squadId: string) => void;
}

const StoreContext = createContext<StoreContextType | null>(null);

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [currentUser] = useState<CandidateProfile>(CURRENT_USER);
  // Deterministic defaults for SSR + first client paint — never read localStorage here.
  const [hydrated, setHydrated] = useState(false);
  const [projects, setProjects] = useState<ProjectRequirement[]>(DEMO_PROJECTS);
  const [activeProjectId, setActiveProjectId] = useState<string>(INITIAL_PROJECT.id);
  const [passedCandidateIds, setPassedCandidateIds] = useState<string[]>([]);
  const [squads, setSquads] = useState<Squad[]>(INITIAL_SQUADS);
  const [invitations, setInvitations] = useState<SquadInvitation[]>(INITIAL_INVITATIONS);
  const [messages, setMessages] = useState<ChatMessage[]>(INITIAL_MESSAGES);
  const [notifications, setNotifications] = useState<Notification[]>(INITIAL_NOTIFICATIONS);

  const activeProject =
    projects.find((p) => p.id === activeProjectId) || projects[0] || INITIAL_PROJECT;

  // Active squad for active project or first available squad
  const activeSquad =
    squads.find((s) => s.projectId === activeProject.id) || squads[0] || null;

  // Ranked candidates based on active project requirements
  const [rankedCandidates, setRankedCandidates] = useState<CandidateProfile[]>([]);

  // Load persisted state only after mount (browser-only).
  useEffect(() => {
    setProjects(getStoredData('pm_projects', DEMO_PROJECTS));
    setActiveProjectId(getStoredData('pm_active_project_id', INITIAL_PROJECT.id));
    setPassedCandidateIds(getStoredData('pm_passed_candidates', []));
    setSquads(getStoredData('pm_squads', INITIAL_SQUADS));
    setInvitations(getStoredData('pm_invitations', INITIAL_INVITATIONS));
    setMessages(getStoredData('pm_messages', INITIAL_MESSAGES));
    setNotifications(getStoredData('pm_notifications', INITIAL_NOTIFICATIONS));
    setHydrated(true);
  }, []);

  useEffect(() => {
    const scored = rankCandidatesForProject(INITIAL_CANDIDATES, activeProject);
    setRankedCandidates(scored);
  }, [activeProject]);

  // Persist to localStorage only after hydration so defaults don't wipe stored data.
  useEffect(() => {
    if (!hydrated) return;
    setStoredData('pm_projects', projects);
  }, [projects, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    setStoredData('pm_active_project_id', activeProjectId);
  }, [activeProjectId, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    setStoredData('pm_passed_candidates', passedCandidateIds);
  }, [passedCandidateIds, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    setStoredData('pm_squads', squads);
  }, [squads, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    setStoredData('pm_invitations', invitations);
  }, [invitations, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    setStoredData('pm_messages', messages);
  }, [messages, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    setStoredData('pm_notifications', notifications);
  }, [notifications, hydrated]);

  const invitedCandidateIds = invitations.map((inv) => inv.candidateId);
  const unreadCount = notifications.filter((n) => !n.read).length;

  const setActiveProject = (proj: ProjectRequirement) => {
    setActiveProjectId(proj.id);
  };

  const createProject = (req: Omit<ProjectRequirement, 'id' | 'createdAt'>) => {
    const newProj: ProjectRequirement = {
      ...req,
      id: `proj-${Date.now()}`,
      createdAt: new Date().toISOString(),
      status: 'recruiting',
    };
    setProjects((prev) => [newProj, ...prev]);
    setActiveProjectId(newProj.id);

    // Auto-create initial squad for this project
    const newSquad: Squad = {
      id: `squad-${newProj.id}`,
      projectId: newProj.id,
      memberIds: ['user-self'],
      status: 'pending',
      createdAt: new Date().toISOString(),
      customName: `${newProj.title.split(':')[0]} Squad`,
    };
    setSquads((prev) => [newSquad, ...prev]);

    return newProj;
  };

  const passCandidate = (candidateId: string) => {
    setPassedCandidateIds((prev) => (prev.includes(candidateId) ? prev : [...prev, candidateId]));
  };

  const inviteCandidate = async (candidateId: string, roleOffered?: string): Promise<boolean> => {
    if (!activeSquad) return false;

    // Check squad capacity
    if (activeSquad.memberIds.length >= 4) {
      alert('Squad is already at full capacity (4 members maximum).');
      return false;
    }

    const candidate = INITIAL_CANDIDATES.find((c) => c.id === candidateId);
    if (!candidate) return false;

    // Check if already invited
    const existing = invitations.find(
      (inv) => inv.squadId === activeSquad.id && inv.candidateId === candidateId
    );
    if (existing) return false;

    const newInv: SquadInvitation = {
      id: `inv-${Date.now()}-${Math.random().toString(36).substring(2, 6)}`,
      squadId: activeSquad.id,
      candidateId,
      status: 'pending',
      createdAt: new Date().toISOString(),
      roleOffered: roleOffered || candidate.primaryRole,
    };

    setInvitations((prev) => [newInv, ...prev]);

    // Add local notification
    const newNotif: Notification = {
      id: `notif-${Date.now()}`,
      userId: 'user-self',
      type: 'invitation',
      title: `Invited ${candidate.name}`,
      body: `Sent squad invitation for ${newInv.roleOffered} role on ${activeProject.title}.`,
      read: false,
      createdAt: new Date().toISOString(),
      data: { squadId: activeSquad.id, candidateId },
    };
    setNotifications((prev) => [newNotif, ...prev]);

    // Also call server API in background
    try {
      fetch('/api/squad/invite', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          squadId: activeSquad.id,
          candidateId,
          roleOffered: newInv.roleOffered,
        }),
      }).catch(() => {});
    } catch {}

    return true;
  };

  const respondToInvitation = async (invitationId: string, response: 'accepted' | 'declined') => {
    setInvitations((prev) =>
      prev.map((inv) => (inv.id === invitationId ? { ...inv, status: response } : inv))
    );

    const inv = invitations.find((i) => i.id === invitationId);
    if (inv && response === 'accepted') {
      const candidate = INITIAL_CANDIDATES.find((c) => c.id === inv.candidateId);
      setSquads((prev) =>
        prev.map((sq) => {
          if (sq.id === inv.squadId && !sq.memberIds.includes(inv.candidateId)) {
            const updatedMembers = [...sq.memberIds, inv.candidateId];
            return {
              ...sq,
              memberIds: updatedMembers,
              status: updatedMembers.length >= 4 ? 'active' : sq.status,
            };
          }
          return sq;
        })
      );

      // Add notification
      setNotifications((prev) => [
        {
          id: `notif-${Date.now()}`,
          userId: 'user-self',
          type: 'accepted',
          title: `${candidate?.name || 'Candidate'} accepted invitation!`,
          body: `Joined the squad for ${inv.roleOffered || 'Builder'}.`,
          read: false,
          createdAt: new Date().toISOString(),
          data: { squadId: inv.squadId, candidateId: inv.candidateId },
        },
        ...prev,
      ]);
    }

    try {
      fetch('/api/squad/invite/respond', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ invitationId, response }),
      }).catch(() => {});
    } catch {}
  };

  const sendMessage = async (squadId: string, text: string) => {
    const newMsg: ChatMessage = {
      id: `msg-${Date.now()}`,
      squadId,
      senderId: 'user-self',
      message: text,
      createdAt: new Date().toISOString(),
    };

    setMessages((prev) => [...prev, newMsg]);

    try {
      fetch('/api/chat/messages', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ squadId, senderId: 'user-self', message: text }),
      }).catch(() => {});
    } catch {}
  };

  const markNotificationsAsRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
    try {
      fetch('/api/notifications', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ markAll: true }),
      }).catch(() => {});
    } catch {}
  };

  const finalizeSquad = (squadId: string) => {
    setSquads((prev) =>
      prev.map((sq) =>
        sq.id === squadId ? { ...sq, status: 'active', launchedAt: new Date().toISOString() } : sq
      )
    );

    // Add celebration message
    setMessages((prev) => [
      ...prev,
      {
        id: `msg-launch-${Date.now()}`,
        squadId,
        senderId: 'system',
        message: '🚀 SQUAD LAUNCHED! The team is assembled and sprint initialized.',
        createdAt: new Date().toISOString(),
        isSystem: true,
      },
    ]);

    // Add notification
    setNotifications((prev) => [
      {
        id: `notif-launch-${Date.now()}`,
        userId: 'user-self',
        type: 'squad_formed',
        title: '🎉 Squad Assembled & Launched!',
        body: 'Your 4-builder squad is locked and active. Collaboration room is open.',
        read: false,
        createdAt: new Date().toISOString(),
        data: { squadId },
      },
      ...prev,
    ]);
  };

  const resetDiscoverDeck = () => {
    setPassedCandidateIds([]);
  };

  // ---- Demo Squad Management (presenter-only, local state — no API/engine changes) ----

  const demoAddSquadMember = (squadId: string, candidateId: string) => {
    setSquads((prev) =>
      prev.map((sq) => {
        if (sq.id !== squadId) return sq;
        if (sq.memberIds.includes(candidateId) || sq.memberIds.length >= 4) return sq;
        const updatedMembers = [...sq.memberIds, candidateId];
        return {
          ...sq,
          memberIds: updatedMembers,
          status: updatedMembers.length >= 4 ? 'active' : sq.status,
        };
      })
    );
  };

  const demoRemoveSquadMember = (squadId: string, candidateId: string) => {
    if (candidateId === 'user-self') return;
    setSquads((prev) =>
      prev.map((sq) => {
        if (sq.id !== squadId) return sq;
        const updatedMembers = sq.memberIds.filter((id) => id !== candidateId);
        return {
          ...sq,
          memberIds: updatedMembers,
          status: updatedMembers.length >= 4 ? sq.status : 'pending',
        };
      })
    );
  };

  const demoResetSquad = (squadId: string) => {
    setSquads((prev) =>
      prev.map((sq) =>
        sq.id === squadId
          ? { ...sq, memberIds: ['user-self'], status: 'pending', launchedAt: undefined }
          : sq
      )
    );
  };

  return (
    <StoreContext.Provider
      value={{
        currentUser,
        projects,
        activeProject,
        candidates: rankedCandidates,
        passedCandidateIds,
        invitedCandidateIds,
        squads,
        activeSquad,
        invitations,
        messages,
        notifications,
        unreadCount,
        setActiveProject,
        createProject,
        passCandidate,
        inviteCandidate,
        respondToInvitation,
        sendMessage,
        markNotificationsAsRead,
        finalizeSquad,
        resetDiscoverDeck,
        demoAddSquadMember,
        demoRemoveSquadMember,
        demoResetSquad,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
}

export function useStore() {
  const context = useContext(StoreContext);
  if (!context) {
    throw new Error('useStore must be used within a StoreProvider');
  }
  return context;
}
