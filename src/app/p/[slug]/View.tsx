'use client'
import { Render } from '@puckeditor/core'
import { config } from '@/lib/cms/blocks'
export default function View({ data }: { data: any }) { return <main><a href="/" style={{ display: 'inline-block', padding: '14px 20px', fontWeight: 600 }}>← Retour au site</a><Render config={config} data={data} /></main> }
