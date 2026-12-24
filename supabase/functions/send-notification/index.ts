// Notification delivery is paused until the server-side queue is ready.
Deno.serve((req) => {
  const headers = { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' }
  if (req.method !== 'POST') {
    return new Response(JSON.stringify({ error: 'method_not_allowed' }), {
      status: 405, headers: { ...headers, Allow: 'POST' },
    })
  }
  return new Response(JSON.stringify({ error: 'temporarily_unavailable' }), {
    status: 503, headers,
  })
})
