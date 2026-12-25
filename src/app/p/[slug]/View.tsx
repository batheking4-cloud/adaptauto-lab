'use client'
import { Render } from '@puckeditor/core'
import { config } from '@/lib/cms/blocks'
export default function View({ data }: { data: any }) { return <main><Render config={config} data={data} /></main> }
