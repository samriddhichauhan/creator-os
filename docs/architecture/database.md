# CreatorOS Database Architecture

CreatorOS follows a multi-tenant architecture.

Hierarchy:

Organization
 ├── Users
 ├── Instagram Accounts
 ├── Conversations
 ├── Leads
 ├── Automations
 ├── Knowledge Base
 └── Analytics

Every major entity belongs to an organization.

All records use UUIDs.

Soft delete supported.

Audit logs enabled.