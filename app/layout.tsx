import type { Metadata } from 'next';
import { Space_Grotesk, Syne } from 'next/font/google';
import './globals.css';
const space=Space_Grotesk({variable:'--font-space',subsets:['latin']});
const syne=Syne({variable:'--font-syne',subsets:['latin']});
export const metadata:Metadata={title:'Use Less — Make your food money go further',description:'A private Nigerian meal-planning and food-budgeting MVP.',icons:{icon:'/use-less-mark.svg'}};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="en"><body className={`${space.variable} ${syne.variable}`}>{children}</body></html>}
