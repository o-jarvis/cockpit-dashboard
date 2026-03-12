import { NextRequest, NextResponse } from 'next/server'
import db from '@/lib/db'
import { z } from 'zod'

// Validation schema for update
const updateRevenueSchema = z.object({
  amount: z.number().positive().optional(),
  date: z.string().optional(),
  category: z.string().min(1, '分类不能为空').optional(),
  source: z.string().min(1, '来源不能为空').optional(),
})

// GET /api/revenue/stats - Get revenue statistics
export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams
    const startDate = searchParams.get('startDate')
    const endDate = searchParams.get('endDate')

    // Get total revenue
    let totalQuery = 'SELECT COALESCE(SUM(amount), 0) as total FROM revenues'
    let trendQuery = `
      SELECT 
        substr(date, 1, 7) as month,
        SUM(amount) as total
      FROM revenues
    `
    let params: any[] = []

    if (startDate || endDate) {
      const whereConditions: string[] = []
      
      if (startDate) {
        whereConditions.push('date >= ?')
        params.push(startDate)
      }
      
      if (endDate) {
        whereConditions.push('date <= ?')
        params.push(endDate)
      }
      
      totalQuery += ' WHERE ' + whereConditions.join(' AND')
      trendQuery += ' WHERE ' + whereConditions.join(' AND')
    }

    trendQuery += ' GROUP BY substr(date, 1, 7) ORDER BY month DESC LIMIT 12'

    // Execute queries
    const totalStmt = db.prepare(totalQuery)
    const totalResult = totalStmt.get(...params) as any
    const total = totalResult?.total || 0

    const trendStmt = db.prepare(trendQuery)
    const trendResults = trendStmt.all(...params) as any[]

    // Get category breakdown
    let categoryQuery = `
      SELECT 
        category,
        SUM(amount) as total,
        COUNT(*) as count
      FROM revenues
    `
    
    let categoryParams: any[] = []
    if (startDate || endDate) {
      const whereConditions: string[] = []
      
      if (startDate) {
        whereConditions.push('date >= ?')
        categoryParams.push(startDate)
      }
      if (endDate) {
        whereConditions.push('date <= ?')
        categoryParams.push(endDate)
      }
      
      categoryQuery += ' WHERE ' + whereConditions.join(' AND')
    }
    
    categoryQuery += ' GROUP BY category ORDER BY total DESC'

    const categoryStmt = db.prepare(categoryQuery)
    const categoryResults = categoryStmt.all(...categoryParams) as any[]

    // Format trend data for charts
    const formattedTrend = trendResults.map(item => ({
      month: item.month,
      revenue: item.total
    }))

    // Get last 5 revenues for recent activity
    const recentStmt = db.prepare(`
      SELECT 
        id,
        amount,
        date,
        category,
        source,
        createdAt
      FROM revenues
      ORDER BY date DESC, createdAt DESC
      LIMIT 5
    `)
    const recentRevenues = recentStmt.all() as any[]

    return NextResponse.json({
      data: {
        total,
        trend: formattedTrend,
        categories: categoryResults,
        recentRevenues
      }
    })
  } catch (error) {
    console.error('Error fetching revenue stats:', error)
    return NextResponse.json({ error: 'Failed to fetch revenue stats' }, { status: 500 })
  }
}

// PUT /api/revenue - Update revenue record
export async function PUT(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams
    const id = searchParams.get('id')

    if (!id) {
      return NextResponse.json({ error: 'Revenue ID is required' }, { status: 400 })
    }

    const body = await request.json()
    const result = updateRevenueSchema.safeParse(body)

    if (!result.success) {
      return NextResponse.json({ error: 'Validation failed', details: result.error }, { status: 400 })
    }

    const updateFields: string[] = []
    const params: any[] = []

    for (const [key, value] of Object.entries(result.data)) {
      if (value !== undefined) {
        updateFields.push(`${key} = ?`)
        params.push(value)
      }
    }

    if (updateFields.length === 0) {
      return NextResponse.json({ error: 'No fields to update' }, { status: 400 })
    }

    params.push(id)
    updateFields.push('updatedAt = ?')

    const stmt = db.prepare(`
      UPDATE revenues 
      SET ${updateFields.join(', ')}
      WHERE id = ?
    `)
    
    const resultObj = stmt.run(...params)
    
    if (resultObj.changes === 0) {
      return NextResponse.json({ error: 'Revenue record not found' }, { status: 404 })
    }

    // Return updated record
    const selectStmt = db.prepare('SELECT * FROM revenues WHERE id = ?')
    const updatedRevenue = selectStmt.get(id) as any

    return NextResponse.json({ 
      data: {
        ...updatedRevenue,
        date: new Date(updatedRevenue.date).toISOString().split('T')[0]
      }
    })
  } catch (error) {
    console.error('Error updating revenue:', error)
    return NextResponse.json({ error: 'Failed to update revenue' }, { status: 500 })
  }
}
