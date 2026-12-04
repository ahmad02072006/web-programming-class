// opt = [text, isCode, why]. QUIZ = the 8 slide quizzes from the Week 14 Monday lecture PDF.
const make = (list) => list.map(([topic, q, correct, opts], i) => ({ id: i + 1, topic, q, correct, opts: opts.map(([t, why]) => [t, false, why]) }));

export const QUIZ = make([
  ['Choosing the right verb', 'A user changes only their email address. Which request updates just that field and leaves the other fields untouched?', 1, [
    ['PUT /users/5', 'PUT replaces the whole resource, so missing fields would be lost.'], ['PATCH /users/5', 'PATCH is a partial update: only changed fields are sent.'], ['POST /users/5', 'POST creates a new resource.'], ['GET /users/5?email=new@x.com', 'GET must only read.'], ['DELETE /users/5, then POST /users', 'This destroys the record and its id.']]],
  ['Unauthenticated request', 'A visitor who is not logged in calls GET /api/profile. Which status code should the API return?', 3, [
    ['403 Forbidden', '403 means the server knows you but you lack permission.'], ['404 Not Found', 'The route exists.'], ['500 Internal Server Error', '500 is a server fault.'], ['401 Unauthorized', 'Authentication is required or failed.'], ['400 Bad Request', '400 is for malformed requests.']]],
  ['fetch on a 404', 'The server answers fetch("/api/users/999") with HTTP 404. What happens to the promise?', 2, [
    ['It rejects with a TypeError', 'TypeError is for network-level failures.'], ['It rejects with an Error("404")', 'fetch never throws for a status by itself.'], ['It resolves with a Response whose ok is false', 'A response arrived, so the promise resolves.'], ['It never settles', 'It settles when response headers arrive.'], ['It resolves with null', 'It resolves with a Response object.']]],
  ['Empty bodies', 'A DELETE succeeds with 204 No Content. What happens if the code calls await res.json()?', 2, [
    ['It returns null', 'An empty body does not become null.'], ['It returns {}', 'No value is invented.'], ['It throws a SyntaxError', 'An empty body is not valid JSON.'], ['It returns undefined', 'It either parses or rejects.'], ['It returns "No Content"', 'The status text is in res.statusText.']]],
  ['Where a secret lives', 'Your React app calls a paid AI API that needs a secret key. Where should the key be stored?', 3, [
    ['In a const in App.jsx', 'It is compiled into the public bundle.'], ['In .env.local with a VITE_ prefix', 'The prefix embeds it in public JavaScript.'], ['In localStorage', 'Scripts and users can read it.'], ['On your own backend, which calls the API', 'The secret stays on the server.'], ['In the URL query string', 'URLs leak into history and logs.']]],
  ['Dependency array', 'Why does useFetch list [url] in its dependency array?', 2, [
    ['To prevent an infinite render loop', 'It controls when the effect re-runs.'], ['Because fetch needs it', 'The array belongs to useEffect.'], ['So the effect re-runs, aborting the old request, when url changes', 'A new url needs new data.'], ['To cache the response', 'useEffect caches nothing.'], ['To run only on mount', 'That is an empty array.']]],
  ['Fixing CORS', 'A third-party API sends no CORS headers, so your fetch is blocked. What is the correct fix?', 2, [
    ['Add mode: "no-cors"', 'The response is opaque and unreadable.'], ['Use XMLHttpRequest', 'Same cross-origin rules apply.'], ['Call it from your own backend, or ask the API to allow your origin', 'CORS is controlled by the server.'], ['Set Access-Control-Allow-Origin in React', 'The server must send that header.'], ['Ask users to disable CORS', 'Unsafe and not a real solution.']]],
  ['Appending pages', 'Why use setRepos(prev => [...prev, ...data]) instead of setRepos(data)?', 4, [
    ['React requires spread for arrays', 'There is no such rule.'], ['setRepos(data) is slower', 'Speed is not the point.'], ['To stop the effect running twice', 'It does not affect effect runs.'], ['data is read-only', 'data is an ordinary array.'], ['To keep earlier pages and add the new one', 'Replacing would lose earlier pages.']]],
]);

// 12 practice questions written from the lecture slides (NOT the official course Sprint Quiz).
const s = (topic, q, correct, texts, why) => [topic, q, correct, texts.map((t, i) => [t, i === correct ? why : 'Not this one. Check the correct answer.'])];
export const SPRINT = make([
  s('REST', 'Which method creates a new user in the /users collection?', 0, ['POST', 'GET', 'PATCH', 'DELETE'], 'POST /users creates a resource from a JSON body.'),
  s('Status codes', 'Which code usually answers a successful POST that created something?', 2, ['204', '301', '201', '401'], '201 Created.'),
  s('Request body', 'What do you pass as body when sending an object with fetch?', 1, ['The object itself', 'JSON.stringify(object)', 'object.toString()', 'JSON.parse(object)'], 'The body is sent as a JSON string.'),
  s('Headers', 'Which header tells the server the body is JSON?', 3, ['Accept-Language', 'Authorization', 'Origin', 'Content-Type'], 'Content-Type: application/json.'),
  s('Three states', 'Which three states should a fetching component handle?', 0, ['loading, error, data', 'open, closed, idle', 'props, state, refs', 'get, post, delete'], 'Always handle all three.'),
  s('Cleanup', 'What does controller.abort() in the effect cleanup do?', 2, ['Reloads the page', 'Clears state', 'Cancels the stale request', 'Retries the request'], 'It prevents race conditions.'),
  s('Abort errors', 'In catch, which error name should be ignored after an abort?', 1, ['TypeError', 'AbortError', 'SyntaxError', 'RangeError'], 'An abort is intentional.'),
  s('Auth', 'Which header format sends a bearer token?', 3, ['Token: abc', 'Bearer: abc', 'Auth: Bearer abc', 'Authorization: Bearer abc'], 'The Authorization header with the Bearer scheme.'),
  s('Forbidden', 'You are logged in but not allowed to do something. Which code fits?', 0, ['403', '401', '404', '200'], '403 Forbidden.'),
  s('Rate limits', 'Which header says when a GitHub rate limit resets?', 2, ['x-ratelimit-limit', 'retry-url', 'x-ratelimit-reset', 'content-length'], 'It holds the reset time in seconds since 1970.'),
  s('Custom hooks', 'Why must a custom hook name start with "use"?', 1, ['JavaScript requires it', 'So the Rules of Hooks can be applied', 'To make fetch faster', 'To export it'], 'React tooling recognises hooks by the prefix.'),
  s('Pagination', 'With per_page=6, a page returns 2 items. What does that mean?', 3, ['An error happened', 'Fetch the same page again', 'The token expired', 'It is the last page'], 'Fewer than per_page means no more pages.'),
]);
