// The three service groups, in the order used by the menu, the home page and
// the "other services" block on service pages. `group` in services.json
// matches `key` here.
import services from "./services.json";

export const serviceGroups = [
  {
    key: "email",
    title: "Email",
    text: "Messages that reach your customers.",
  },
  {
    key: "accounts",
    title: "Accounts and security",
    text: "Your team in, everyone else out.",
  },
  {
    key: "growth",
    title: "Automation and websites",
    text: "More enquiries answered, with less admin.",
  },
].map((g) => ({ ...g, items: services.filter((s) => s.group === g.key) }));
