# Zephflow Security Audit Report

## 1. Authentication Bypass (Broken Access Control)
**Vulnerability Type:** Broken Access Control / Authentication Bypass
**Location:** `frontend/src/proxy.ts` (Lines 4-51)
**Description:** 
The middleware file responsible for enforcing authentication and redirecting unauthenticated users from protected routes (e.g., `/dashboard`, `/projects`) is misnamed. Next.js App Router requires the middleware file to be named `middleware.ts` (or `.js`) in the `src/` directory. Because it is named `proxy.ts`, Next.js does not execute it. As a result, unauthenticated users can access protected pages directly.
**Remediation:** 
Rename `frontend/src/proxy.ts` to `frontend/src/middleware.ts` to ensure Next.js correctly registers and executes the authentication protection logic on every request.

## 2. Cross-Site Scripting (XSS)
**Vulnerability Type:** Reflected/Stored XSS
**Location:** `frontend/src/app/layout.tsx` (Line 26)
**Description:** 
The application reads the `theme` cookie and directly interpolates it into an inline script using `dangerouslySetInnerHTML` to prevent FOUC (Flash of Unstyled Content).
```javascript
  const theme = cookieStore.get("theme")?.value || "system";
  const themeScript = `
    (function() {
      try {
        var theme = "${theme}"; // <-- VULNERABILITY
        ...
```
An attacker can inject malicious payloads by setting the `theme` cookie to a string such as `"; alert(1); //`. This breaks out of the JavaScript string context and executes arbitrary JavaScript on the victim's browser.
**Remediation:** 
Use `JSON.stringify(theme)` to safely serialize the value into the script block, or utilize a safer DOM insertion mechanism.
Example fix:
```javascript
var theme = ${JSON.stringify(theme)};
```

## 3. Missing Row Level Security (RLS) on `projects` Table
**Vulnerability Type:** Insecure Direct Object Reference (IDOR) / Data Exposure
**Location:** `supabase/migrations/20260616093432_create_projects_table.sql` (Lines 3-10)
**Description:** 
The `projects` table is created without enabling Row Level Security (RLS). In Supabase, if RLS is not enabled, any client communicating with the database using the `anon` key can perform all operations (SELECT, INSERT, UPDATE, DELETE) on the table. Since the `anon` key is public to the frontend, any user (even unauthenticated) can read, modify, or delete all projects.
**Remediation:** 
Enable RLS on the table (`ALTER TABLE projects ENABLE ROW LEVEL SECURITY;`) and create strict policies that restrict access to authenticated users. Ownership policies (e.g., matching a `user_id` column to `auth.uid()`) should also be added to ensure users can only access their own projects.

## 4. Insecure Row Level Security (RLS) on `workflow_events` Table
**Vulnerability Type:** Broken Access Control / Data Exposure
**Location:** `supabase/migrations/20260616162703_create_workflow_events_table.sql` (Line 14 and Line 18)
**Description:** 
While RLS is enabled on the `workflow_events` table, the defined policies explicitly allow `true` for all operations:
```sql
create policy "Enable read access for all users" on public.workflow_events for select using (true);
create policy "Enable insert access for all users" on public.workflow_events for insert with check (true);
```
This allows any user, including unauthenticated attackers, to read all workflow events and insert arbitrary workflow events. This can lead to database pollution and could deceive users into believing unauthorized tasks are occurring.
**Remediation:** 
Modify the policies to restrict access. They must at least be restricted to `auth.role() = 'authenticated'` for both read and insert actions, or scoped to specific projects/users.
