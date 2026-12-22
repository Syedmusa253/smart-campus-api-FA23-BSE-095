# Smart Campus API fixes

## Bug 1: API could not start
- File: src/models/ServiceRequest.js
- Why it happened: A missing comma after `priority` stopped Node.js from parsing the request schema.
- Fix: Added the comma before `status` so the API and seed script can load the model.

## Bug 2: Students could use administrator routes
- File: src/middleware/auth.js
- Why it happened: The role check assigned `'admin'` to every authenticated user.
- Fix: Used `===` to compare roles so students receive 403 on administrator routes.

## Bug 3: Students could read another student's request
- File: src/routes/requests.js
- Why it happened: The single-request route returned any request it found by ID.
- Fix: Reused `isOwnerOrAdmin` to return 403 unless the caller owns the request or is an administrator.

## Bug 4: Requests could skip statuses
- File: src/utils/workflow.js
- Why it happened: The workflow accepted any later status, allowing a jump from Submitted to Resolved.
- Fix: Required the new status to be exactly one position ahead of the current status.

## Bug 5: Closed requests counted as open
- File: src/routes/requests.js
- Why it happened: The statistics query excluded only Resolved, so it counted Closed requests too.
- Fix: Counted only Submitted, Assigned and In Progress requests in each category.

## Bug 6: User responses included password hashes
- File: src/models/User.js
- Why it happened: Registration, login and profile responses serialized the entire user document.
- Fix: Removed `password` from the JSON output while keeping the hash available for login checks.

## Bug 7: Invalid input returned server errors and stack traces
- File: src/middleware/errorHandler.js
- Why it happened: The handler treated invalid IDs and schema validation errors as 500s and sent stack traces to clients.
- Fix: Returned 400 for invalid input and kept unexpected error details in the server log.

## Warning: Duplicate email index
- File: src/models/User.js
- Why it happened: The email field and a separate schema declaration both defined the same unique index.
- Fix: Removed the duplicate declaration and kept `unique: true` on the email field.
