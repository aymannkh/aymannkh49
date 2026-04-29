import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { clubApi } from "../api/client";
import {
  initialAiSuggestions,
  initialClasses,
  initialCoaches,
  initialMembers,
  initialPayments,
  initialSecurityLogs,
  initialStats,
  initialSubscriptions,
  mockUsers
} from "../data/appData";

const AppContext = createContext(null);

export function AppProvider({ children }) {
  const [currentUser, setCurrentUser] = useState(mockUsers[0]);
  const [members, setMembers] = useState(initialMembers);
  const [subscriptions, setSubscriptions] = useState(initialSubscriptions);
  const [payments, setPayments] = useState(initialPayments);
  const [classes, setClasses] = useState(initialClasses);
  const [coaches, setCoaches] = useState(initialCoaches);
  const [aiSuggestions, setAiSuggestions] = useState(initialAiSuggestions);
  const [securityLogs, setSecurityLogs] = useState(initialSecurityLogs);
  const [isApiConnected, setIsApiConnected] = useState(false);

  useEffect(() => {
    let isMounted = true;

    async function bootstrap() {
      try {
        const [
          dashboardStats,
          apiMembers,
          apiSubscriptions,
          apiPayments,
          apiClasses,
          apiCoaches,
          apiRecommendations,
          apiSecurityLogs,
        ] = await Promise.all([
          clubApi.fetchDashboardStats(),
          clubApi.fetchMembers(),
          clubApi.fetchSubscriptions(),
          clubApi.fetchPayments(),
          clubApi.fetchClasses(),
          clubApi.fetchCoaches(),
          clubApi.fetchRecommendations(),
          clubApi.fetchSecurityLogs(),
        ]);

        if (!isMounted) {
          return;
        }

        setMembers(apiMembers.map(mapMemberFromApi));
        setSubscriptions(apiSubscriptions.map(mapSubscriptionFromApi));
        setPayments(apiPayments.map(mapPaymentFromApi));
        setClasses(apiClasses.map(mapClassFromApi));
        setAiSuggestions(apiRecommendations.map(mapRecommendationFromApi));
        setSecurityLogs(apiSecurityLogs.map(mapSecurityLogFromApi));
        setCoaches(apiCoaches.map(mapCoachFromApi));
        setIsApiConnected(Boolean(dashboardStats));
      } catch {
        if (isMounted) {
          setIsApiConnected(false);
        }
      }
    }

    bootstrap();
    return () => {
      isMounted = false;
    };
  }, []);

  const overviewStats = useMemo(() => {
    const activeMembers = members.filter((member) => member.status === "Actif").length;
    const paidPayments = payments.filter((payment) => payment.status === "Paye").length;
    const totalRevenue = subscriptions.reduce((sum, item) => sum + item.price, 0);
    const filledClasses = classes.filter((item) => item.attendees >= item.capacity).length;

    return [
      { ...initialStats[0], value: String(activeMembers) },
      { ...initialStats[1], value: `${totalRevenue} MAD` },
      { ...initialStats[2], value: `${paidPayments}/${payments.length}` },
      { ...initialStats[3], value: String(aiSuggestions.length) },
      {
        label: "Cours complets",
        value: String(filledClasses),
        delta: "Live",
        detail: "Sessions a surveiller"
      }
    ];
  }, [aiSuggestions.length, classes, members, payments, subscriptions]);

  const logout = () => setCurrentUser(null);

  const loginAsRole = (role) => {
    const user = mockUsers.find((item) => item.role === role) || mockUsers[0];
    setCurrentUser(user);
  };

  const addSecurityLog = (message) => {
    const stamp = new Date().toLocaleTimeString("fr-FR", {
      hour: "2-digit",
      minute: "2-digit"
    });
    setSecurityLogs((current) => [`${stamp}  ${message}`, ...current].slice(0, 8));
  };

  const createId = () => globalThis.crypto?.randomUUID?.() || `${Date.now()}-${Math.random()}`;

  const addMember = (payload) => {
    const member = { id: createId(), attendance: "0%", status: "Actif", ...payload };
    setMembers((current) => [member, ...current]);
    addSecurityLog(`Nouveau membre cree: ${member.name}`);
    createMemberOnApi(member);
  };

  const addSubscription = (payload) => {
    const item = { id: createId(), ...payload };
    setSubscriptions((current) => [item, ...current]);
    addSecurityLog(`Nouvelle formule creee: ${item.title}`);
    createSubscriptionOnApi(item);
  };

  const addPayment = (payload) => {
    const item = { id: createId(), ...payload };
    setPayments((current) => [item, ...current]);
    addSecurityLog(`Paiement enregistre: ${item.member}`);
    createPaymentOnApi(item);
  };

  const addClass = (payload) => {
    const item = {
      id: createId(),
      ...payload,
      attendees: Number(payload.attendees),
      capacity: Number(payload.capacity)
    };
    setClasses((current) => [item, ...current]);
    addSecurityLog(`Cours ajoute: ${item.title}`);
    createClassOnApi(item);
  };

  const addAiSuggestion = (payload) => {
    const item = { id: createId(), ...payload };
    setAiSuggestions((current) => [item, ...current]);
    addSecurityLog(`Suggestion IA creee pour ${item.member}`);
    createRecommendationOnApi(item);
  };

  async function createMemberOnApi(member) {
    try {
      const created = await clubApi.createMember({
        name: member.name,
        goal: member.goal,
        attendance: member.attendance,
        status: member.status,
        plan_name: member.plan,
      });
      setMembers((current) => replaceDraft(current, member.id, mapMemberFromApi(created)));
      setIsApiConnected(true);
    } catch {
      setIsApiConnected(false);
    }
  }

  async function createSubscriptionOnApi(item) {
    try {
      const created = await clubApi.createSubscription({
        title: item.title,
        price: item.price,
        perks: item.perks,
        members_count: item.members,
      });
      setSubscriptions((current) => replaceDraft(current, item.id, mapSubscriptionFromApi(created)));
      setIsApiConnected(true);
    } catch {
      setIsApiConnected(false);
    }
  }

  async function createPaymentOnApi(item) {
    try {
      const created = await clubApi.createPayment({
        member_name: item.member,
        amount: item.amount,
        method: item.method,
        status: item.status,
      });
      setPayments((current) => replaceDraft(current, item.id, mapPaymentFromApi(created)));
      setIsApiConnected(true);
    } catch {
      setIsApiConnected(false);
    }
  }

  async function createClassOnApi(item) {
    try {
      const created = await clubApi.createClass({
        title: item.title,
        coach_name: item.coach,
        attendees: item.attendees,
        capacity: item.capacity,
        time: item.time,
      });
      setClasses((current) => replaceDraft(current, item.id, mapClassFromApi(created)));
      setIsApiConnected(true);
    } catch {
      setIsApiConnected(false);
    }
  }

  async function createRecommendationOnApi(item) {
    try {
      const created = await clubApi.createRecommendation({
        member_name: item.member,
        recommendation: item.recommendation,
        confidence: item.confidence,
      });
      setAiSuggestions((current) => replaceDraft(current, item.id, mapRecommendationFromApi(created)));
      setIsApiConnected(true);
    } catch {
      setIsApiConnected(false);
    }
  }

  const value = {
    aiSuggestions,
    classes,
    coaches,
    currentUser,
    loginAsRole,
    logout,
    members,
    isApiConnected,
    overviewStats,
    payments,
    securityLogs,
    subscriptions,
    addAiSuggestion,
    addClass,
    addMember,
    addPayment,
    addSubscription
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

function replaceDraft(items, draftId, createdItem) {
  return items.map((item) => (item.id === draftId ? createdItem : item));
}

function mapMemberFromApi(member) {
  return {
    id: member.id,
    name: member.name,
    goal: member.goal,
    attendance: member.attendance,
    status: member.status,
    plan: member.plan_label || member.plan?.title || "Sans formule",
  };
}

function mapSubscriptionFromApi(item) {
  return {
    id: item.id,
    title: item.title,
    price: item.price,
    perks: item.perks,
    members: item.members_count,
  };
}

function mapPaymentFromApi(item) {
  return {
    id: item.id,
    member: item.member_name,
    amount: item.amount,
    method: item.method,
    status: item.status,
  };
}

function mapClassFromApi(item) {
  return {
    id: item.id,
    title: item.title,
    coach: item.coach_name || "Coach non assigne",
    attendees: item.attendees,
    capacity: item.capacity,
    time: item.time,
  };
}

function mapRecommendationFromApi(item) {
  return {
    id: item.id,
    member: item.member_name,
    recommendation: item.recommendation,
    confidence: item.confidence,
  };
}

function mapCoachFromApi(item) {
  return {
    id: item.id,
    name: item.name,
    specialty: item.specialty,
    load: item.weekly_load,
  };
}

function mapSecurityLogFromApi(item) {
  const date = new Date(item.created_at);
  const stamp = Number.isNaN(date.getTime())
    ? ""
    : date.toLocaleTimeString("fr-FR", { hour: "2-digit", minute: "2-digit" });
  return `${stamp}  ${item.message}`.trim();
}

export function useAppContext() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error("useAppContext must be used inside AppProvider");
  }
  return context;
}
