const json = (data: unknown, status = 200) => Response.json(data, { status })

export default {
  async fetch(request, env): Promise<Response> {
    const url = new URL(request.url)

    // GET /api/stock -> { "1": 40, "2": 25, ... }
    if (url.pathname === '/api/stock' && request.method === 'GET') {
      const { results } = await env.DB.prepare(
        'SELECT product_id, qty FROM stock',
      ).all<{ product_id: number; qty: number }>()
      return json(Object.fromEntries(results.map((r) => [r.product_id, r.qty])))
    }

    // PUT /api/stock/:id  тело { "qty": 41 } -> записать это число в базу
    const match = url.pathname.match(/^\/api\/stock\/(\d+)$/)
    if (match && request.method === 'PUT') {
      const productId = Number(match[1])
      const body = (await request.json().catch(() => null)) as { qty?: unknown } | null
      const qty = body?.qty
      if (typeof qty !== 'number' || !Number.isInteger(qty) || qty < 0) {
        return json({ error: 'qty должно быть целым числом ≥ 0' }, 400)
      }
      const result = await env.DB.prepare(
        'UPDATE stock SET qty = ? WHERE product_id = ?',
      )
        .bind(qty, productId)
        .run()
      if (result.meta.changes === 0) return json({ error: 'товар не найден' }, 404)
      return json({ product_id: productId, qty })
    }

    if (url.pathname.startsWith('/api/')) return json({ error: 'not found' }, 404)
    return env.ASSETS.fetch(request)
  },
} satisfies ExportedHandler<Env>
