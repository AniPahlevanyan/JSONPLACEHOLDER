# JSONPlaceholder API Test Suite

API test suite built with Playwright against the public JSONPlaceholder
REST API.

Covers GET, POST, PUT, PATCH and DELETE across the posts and todos
resources. Assertions check status codes, collection size, field types
and field values, including that record ids are unique across the
collection. Requests are chained so created records use ids taken from a
real response rather than hardcoded values.

Note: JSONPlaceholder is a mock API — write operations return success
responses without persisting, so this suite exercises the API contract
rather than real persistence.

Run with npx playwright test
