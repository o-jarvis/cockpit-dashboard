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

// DELETE /api/revenue - Delete revenue record
export async function DELETE(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams
    const id = searchParams.get('id')

    if (!id) {
      return NextResponse.json({ error: 'Revenue ID is required' }, { status: 400 })
    }

    const stmt = db.prepare('DELETE FROM revenues WHERE id = ?')
    const result = stmt.run(id)

    if (result.changes === 0) {
      return NextResponse.json({ error: 'Revenue record not found' }, { status: 404 })
    }

    return NextResponse.json({ message: 'Revenue deleted successfully' })
  } catch (error) {
    console.error('Error deleting revenue:', error)
    return NextResponse.json({ error: 'Failed to delete revenue' }, { status: 500 })
  }
}
