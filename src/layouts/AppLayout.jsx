import { useState } from 'react'
import { Outlet } from 'react-router-dom'
import Sidebar from '../components/Sidebar'
import Navbar from '../components/Navbar'
export default function AppLayout(){const [collapsed,setCollapsed]=useState(false);const [mobile,setMobile]=useState(false);return <div className="min-h-screen bg-navy"><Sidebar collapsed={collapsed} setCollapsed={setCollapsed}/>{mobile&&<div className="fixed inset-0 z-20 bg-slate-950/80 md:hidden" onClick={()=>setMobile(false)}/>}<main className={`transition-all ${collapsed?'md:ml-20':'md:ml-64'} p-4 md:p-8`}><Navbar onMenu={()=>setMobile(!mobile)}/><Outlet/></main></div>}
