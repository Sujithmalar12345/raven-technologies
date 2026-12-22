# Database notes

`database/schema.sql` creates:

- `admins`: admin email, bcrypt password hash and display name.
- `enquiries`: customer project requests, status and timestamps.

Indexes support enquiry sorting and status filtering. SQL uses positional parameters (`$1`, `$2`, …) to prevent SQL injection. Passwords are never stored in plain text.

Useful queries:
```sql
SELECT status, COUNT(*) FROM enquiries GROUP BY status ORDER BY status;
SELECT id,name,email,service,created_at FROM enquiries ORDER BY created_at DESC;
```
