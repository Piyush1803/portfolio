import "server-only";
import { profile, pullRequests, skillGroups, visibleProjects } from "@/content/profile";
import { NOW, type Message } from "./message";

const idTag = profile.name.toUpperCase().replace(/\s+/g, "-");
const accepted = { idTagInfo: { status: "Accepted" } };

/** One OCPP 1.6 message per section, in page order. */
export const messages = {
  hero: {
    order: 0,
    step: "BootNotification",
    request: { chargePointVendor: profile.name, model: profile.jobTitle },
    response: { status: "Accepted" },
  },
  about: { order: 1, step: "Authorize", request: { idTag }, response: accepted },
  experience: {
    order: 2,
    step: "StartTransaction",
    request: { connectorId: 1, idTag, meterStart: 0 },
    response: { transactionId: 1, ...accepted },
  },
  skills: {
    order: 3,
    step: "MeterValues",
    request: { connectorId: 1, skillGroups: skillGroups.length },
    response: {},
  },
  projects: {
    order: 4,
    step: "StatusNotification",
    request: { connectorId: 1, status: "Charging", projects: visibleProjects.length },
    response: {},
  },
  openSource: {
    order: 5,
    step: "DataTransfer",
    request: { vendorId: "open-source", pullRequests: pullRequests.length },
    response: { status: "Accepted" },
  },
  studio: { order: 6, step: "Heartbeat", request: {}, response: { currentTime: NOW } },
  contact: {
    order: 7,
    step: "StopTransaction",
    request: { transactionId: 1, meterStop: 100, reason: "Local" },
    response: accepted,
  },
} satisfies Record<string, Message>;
