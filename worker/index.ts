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
      // Остаток и запись в журнал меняются одним batch: либо оба, либо ничего.
      // Изменение считает сама база по текущему остатку внутри batch, поэтому
      // в журнал попадает то, что изменилось на самом деле (0 → записи нет).
      const [, update] = await env.DB.batch([
        env.DB.prepare(
          `INSERT INTO movements (product_id, delta, created_at)
           SELECT product_id, ? - qty, strftime('%Y-%m-%dT%H:%M:%SZ', 'now')
           FROM stock WHERE product_id = ? AND qty <> ?`,
        ).bind(qty, productId, qty),
        env.DB.prepare('UPDATE stock SET qty = ? WHERE product_id = ?').bind(qty, productId),
      ])
      if (update.meta.changes === 0) return json({ error: 'товар не найден' }, 404)
      return json({ product_id: productId, qty })
    }

    // GET /api/stock/:id/movements -> последние 10 движений
    const journal = url.pathname.match(/^\/api\/stock\/(\d+)\/movements$/)
    if (journal && request.method === 'GET') {
      const { results } = await env.DB.prepare(
        'SELECT delta, created_at FROM movements WHERE product_id = ? ORDER BY id DESC LIMIT 10',
      )
        .bind(Number(journal[1]))
        .all<{ delta: number; created_at: string }>()
      return json(results)
    }

    if (url.pathname.startsWith('/api/')) return json({ error: 'not found' }, 404)
    return env.ASSETS.fetch(request)
  },
} satisfies ExportedHandler<Env>
