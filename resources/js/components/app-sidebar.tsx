import { NavFooter } from '@/components/nav-footer';
import { NavMain } from '@/components/nav-main';
import { NavUser } from '@/components/nav-user';
import { Sidebar, SidebarContent, SidebarFooter, SidebarHeader, SidebarMenu, SidebarMenuButton, SidebarMenuItem } from '@/components/ui/sidebar';
import { type NavItem } from '@/types';
import { Link } from '@inertiajs/react';
import { BookOpen, Folder, LayoutGrid, Hospital, Instagram, PersonStanding, BriefcaseMedical} from 'lucide-react';
import AppLogo from './app-logo';

const mainNavItems: NavItem[] = [
    {
        title: 'Visão Geral',
        href: '/dashboard',
        icon: LayoutGrid,
    },
    {
        title: 'Voluntários',
        href: '/voluntarios',
        icon: PersonStanding,
    },
    {
        title: 'Hospitais',
        href: '/hospitais',
        icon: Hospital,
    },
    {
        title: 'Visitas',
        href: '/visitas',
        icon: BriefcaseMedical,
    },
];

const footerNavItems: NavItem[] = [
    {
        title: 'Instagram da ONG',
        href: 'https://www.instagram.com/ongesquadraodaalegria/',
        icon: Instagram,
    },
];

export function AppSidebar() {
    return (
        <Sidebar collapsible="icon" variant="inset">
            <SidebarHeader>
                <SidebarMenu>
                    <SidebarMenuItem>
                        <SidebarMenuButton size="lg" asChild>
                            <Link href="/dashboard" prefetch>
                                <AppLogo />
                            </Link>
                        </SidebarMenuButton>
                    </SidebarMenuItem>
                </SidebarMenu>
            </SidebarHeader>

            <SidebarContent>
                <NavMain items={mainNavItems} />
            </SidebarContent>

            <SidebarFooter>
                <NavFooter items={footerNavItems} className="mt-auto" />
                <NavUser />
            </SidebarFooter>
        </Sidebar>
    );
}
