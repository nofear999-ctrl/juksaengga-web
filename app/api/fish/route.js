import { fish } from '../../../lib/shop'

export function GET() {
  return Response.json({ items: fish, isSample: true })
}
