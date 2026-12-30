import { CalendarDays, Contact, FolderClosed, Globe2, History, Mail, PenLine, ShieldCheck, Undo2, Users, UserRoundPlus, Workflow } from 'lucide-react';

export const moduleGroups = [
  {
    id: 'gmail', title: 'Email management', icon: Mail,
    modules: [
      { id: 'signatures', name: 'Email signatures', icon: PenLine, image: 'signature-art.png',
        copy: 'Preview a template with employee details, then apply it to individuals, groups, or the entire directory.' },
      { id: 'vacation', name: 'Vacation responder', icon: CalendarDays, image: 'vacation-art.png',
        copy: 'Schedule an out-of-office reply with start and end dates and a contact for urgent requests.' },
      { id: 'delegates', name: 'Mailbox delegation', icon: Users, image: 'delegates-art.png',
        copy: 'Let a teammate read, send, and manage mail on someone’s behalf. Remove access when coverage ends.' },
      { id: 'forwarding', name: 'Email forwarding', icon: Mail, image: 'forwarding-art.png',
        copy: 'Route new messages to a colleague or team. Check the source mailbox and destination before applying the change.' },
      { id: 'email-recall', name: 'Email recall', icon: Undo2, image: 'recall-art.png',
        copy: 'Check the sender, recipients, and message details before requesting a recall within the allowed window.' },
    ],
  },
  {
    id: 'people', title: 'People and access', icon: Users,
    modules: [
      { id: 'directory', name: 'Employee directory', icon: Contact, image: 'directory-overview.jpg',
        copy: 'Find an employee by name, email, or job title. Narrow results by department, organizational unit, or account status.' },
      { id: 'groups-and-spaces', name: 'Assignment rules', icon: Workflow, image: 'assignment-art.png',
        copy: 'Use rules based on employee details, such as department, to assign new hires to groups and chat spaces.' },
      { id: 'shared-drives', name: 'Shared drives', icon: FolderClosed, image: 'drive-art.png',
        copy: 'Assign authorized drives to teams and review individual access when someone changes roles.' },
      { id: 'shared-contacts', name: 'Shared contacts', icon: UserRoundPlus, image: 'shared-contacts.jpg',
        copy: 'Keep external contacts available to colleagues. Check for duplicates before adding a client or supplier.' },
    ],
  },
  {
    id: 'oversight', title: 'Administration', icon: ShieldCheck,
    modules: [
      { id: 'domains', name: 'Domains', icon: Globe2, image: 'domains.jpg',
        copy: 'Identify the primary domain and review secondary domains associated with your organization.' },
      { id: 'users', name: 'Administrator roles', icon: ShieldCheck, image: 'users.jpg',
        copy: 'Check who has administrator access, update roles, and remove permissions that are no longer needed.' },
      { id: 'history', name: 'Activity history', icon: History, image: 'history.jpg',
        copy: 'Look up a directory, signature, or mailbox change and confirm when it was recorded.' },
    ],
  },
] as const;

export const walkthroughs = {
  signatures: {
    benefits: ['Reuse one layout across a department', 'Catch missing details before rollout', 'Apply changes to a group in one pass'],
    title: 'Roll out a new team signature',
    steps: [
      ['Create a template', 'Set the layout and choose which employee details to include, such as name, title, and phone number.'],
      ['Preview individual signatures', 'Check how the template handles long job titles and missing contact details.'],
      ['Confirm the audience', 'Review the selected employees, group, or directory before applying the template.'],
    ],
  },
  vacation: {
    benefits: ['Plan coverage ahead of leave', 'Tell senders when to expect a reply', 'Direct urgent requests to a colleague'],
    title: 'Prepare for planned leave',
    steps: [
      ['Select the employee', 'Confirm the mailbox that needs an automatic reply.'],
      ['Set the dates', 'Match the start and end dates to the employee’s absence.'],
      ['Write the reply', 'Include the return date and a colleague’s contact details for urgent requests.'],
    ],
  },
  delegates: {
    benefits: ['Keep replies in the original mailbox', 'Review who already has access', 'Remove temporary access after a handover'],
    title: 'Arrange temporary inbox coverage',
    steps: [
      ['Find the mailbox owner', 'Confirm the employee’s address and review existing delegates.'],
      ['Assign a delegate', 'Select the colleague who will read and respond to messages on the owner’s behalf.'],
      ['End the handover', 'Review the delegate list when the owner returns and remove temporary access.'],
    ],
  },
  forwarding: {
    benefits: ['Keep an existing address in use', 'Send new requests to the team taking over', 'Confirm delivery with a test message'],
    title: 'Redirect messages during a handover',
    steps: [
      ['Choose the inbox', 'Identify the address that receives incoming requests.'],
      ['Set the destination', 'Enter the address of the colleague or team taking over those requests.'],
      ['Verify the route', 'Check both addresses before applying the change. Send a test message to confirm delivery.'],
    ],
  },
  'email-recall': {
    benefits: ['Distinguish messages in the same thread', 'Check whether a recall is still possible', 'Review the result before following up'],
    title: 'Respond to a misdirected email',
    steps: [
      ['Identify the message', 'Use the sender, subject, and time sent to distinguish the email from other messages in the thread.'],
      ['Review the recipients', 'Check who received the message and whether the recall window is still open.'],
      ['Check the outcome', 'Submit the recall request and review the recorded result before following up with the sender.'],
    ],
  },
  directory: {
    benefits: ['Distinguish employees with similar names', 'Find accounts in a specific team', 'Review memberships before changing access'],
    title: 'Find the right employee record',
    steps: [
      ['Search the directory', 'Start with a name, email address, or job title.'],
      ['Narrow the results', 'Use department, organizational unit, or status to distinguish employees with similar names.'],
      ['Confirm the profile', 'Check the employee’s role and memberships before making access changes.'],
    ],
  },
  'groups-and-spaces': {
    benefits: ['Reuse onboarding rules by department', 'Assign groups and chat spaces together', 'Check suggested memberships for each hire'],
    title: 'Set up a new hire’s team memberships',
    steps: [
      ['Choose a condition', 'Use an employee attribute such as department to identify who the rule applies to.'],
      ['Select destinations', 'Choose the groups and chat spaces that employees in that department need.'],
      ['Review a new hire', 'Check which memberships the rule suggests when adding an employee to the directory.'],
    ],
  },
  'shared-drives': {
    benefits: ['Find the drive a team works in', 'Grant access to the whole team', 'Review individual permissions after a transfer'],
    title: 'Review access after a team change',
    steps: [
      ['Identify the drive', 'Confirm which authorized drive contains the team’s working files.'],
      ['Assign team access', 'Match the drive to the team responsible for those files.'],
      ['Check individual access', 'Review employees who have moved teams and adjust their access where needed.'],
    ],
  },
  'shared-contacts': {
    benefits: ['Share client and supplier details', 'Find existing contacts by email', 'Compare similar records before saving'],
    title: 'Add a supplier to shared contacts',
    steps: [
      ['Check existing records', 'Search for the supplier’s email address to avoid duplicate contacts.'],
      ['Enter contact details', 'Add the name, organization, email address, and phone number.'],
      ['Review possible matches', 'Compare similar contact and directory records before saving the new entry.'],
    ],
  },
  domains: {
    benefits: ['Find the default email suffix', 'Identify alternate company domains', 'Check a new hire’s address before setup'],
    title: 'Check a domain before onboarding',
    steps: [
      ['Review the domain list', 'Locate the domains associated with your organization.'],
      ['Identify the primary domain', 'Check which address suffix the organization uses by default.'],
      ['Confirm secondary domains', 'Compare the new hire’s expected email address with the listed domains.'],
    ],
  },
  users: {
    benefits: ['Identify existing administrators', 'Match permissions to responsibilities', 'Remove outdated roles after team changes'],
    title: 'Manage an administrator’s access',
    steps: [
      ['Locate the account', 'Find the employee in the directory and confirm their existing access.'],
      ['Review responsibilities', 'Compare the work they need to perform with the available administrator roles.'],
      ['Update permissions', 'Assign the appropriate role or remove access when responsibilities change.'],
    ],
  },
  history: {
    benefits: ['Trace changes to an employee account', 'Match recorded actions to support requests', 'Establish a timeline for follow-up'],
    title: 'Follow up on a reported change',
    steps: [
      ['Identify the request', 'Start with the affected account, expected action, and approximate time.'],
      ['Locate the entry', 'Compare recorded activity with the reported directory, signature, or mailbox change.'],
      ['Confirm the timeline', 'Use the recorded action and timestamp to explain what happened to the requester.'],
    ],
  },
} as const;
