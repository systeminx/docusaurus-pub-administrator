import type {SidebarsConfig} from '@docusaurus/plugin-content-docs';

const sidebars: SidebarsConfig = {
  docs: [
    { type: 'doc', id: 'intro', label: 'Home' },
    {
      type: 'category',
      label: "Getting Started",
      items: [
      "getting-started/system-requirements",
      "getting-started/access-phishaway",
      "getting-started/dashboard",
      {
        type: 'category',
        label: "Using PhishAway Portal",
        link: { type: 'doc', id: "getting-started/grids" },
        collapsed: true,
        items: [

        ],
      },
      "configuration/config",
      ],
    },
    "devices",
    {
      type: 'category',
      label: "Managing Detected, Reported, and Reviewed Emails",
      link: { type: 'doc', id: "email/manage-emails" },
      collapsed: true,
      items: [
      "email/detected-emails",
      { type: 'doc', id: "email/reported-emails", label: "Reported Emails" },
      { type: 'doc', id: "email/review-emails", label: "Reviewed Emails" },
      ],
    },
    {
      type: 'category',
      label: "Manage Administrator Settings",
      link: { type: 'doc', id: "settings/manage-access" },
      collapsed: true,
      items: [
      "settings/invite-user",
      "settings/remove-access",
      "settings/notification-email-sender",
      ],
    },
  ],
};

export default sidebars;
