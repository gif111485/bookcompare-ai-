import './globals.css';import type { Metadata } from 'next';import { Sidebar } from '@/components/Sidebar';import { Navbar } from '@/components/Navbar';
export const metadata: Metadata = { title: 'BookCompare AI', description: 'Porównuj idee z książek non-fiction i buduj mapę wiedzy.' };
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="pl"><body><div className="flex"><Sidebar/><div className="min-w-0 flex-1"><Navbar/>{children}</div></div></body></html>}
