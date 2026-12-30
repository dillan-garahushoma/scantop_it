import {createFileRoute} from '@tanstack/react-router'
import Admin from '@/commerce/Admin'
export const Route=createFileRoute('/admin')({
 component:Admin,
 head:()=>({meta:[{title:'Scantop · Staff workspace'},{name:'robots',content:'noindex,nofollow'}]})
})
