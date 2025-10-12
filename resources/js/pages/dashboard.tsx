import { PlaceholderPattern } from '@/components/ui/placeholder-pattern';
import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import { Head, Link } from '@inertiajs/react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Users, UserCheck, Settings } from 'lucide-react';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Dashboard',
        href: '/dashboard',
    },
];

interface Props {
    permissions: Record<string, boolean>;
    userRole: string;
}

export default function Dashboard({ permissions, userRole }: Props) {
    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Dashboard" />
            <div className="flex h-full flex-1 flex-col gap-4 rounded-xl p-4 overflow-x-auto">
                {/* Informações do usuário */}
                <div className="mb-4 p-4 bg-blue-50 rounded-lg border border-blue-200">
                    <h2 className="text-lg font-semibold text-blue-900">
                        Bem-vindo! Você é: <span className="capitalize">{userRole}</span>
                    </h2>
                </div>

                {/* Cards de Ações Rápidas */}
                <div className="grid auto-rows-min gap-4 md:grid-cols-3">
                    {/* Card Gerenciar Usuários - apenas admin e diretor */}
                    {permissions.manage_users && (
                        <Card className="hover:shadow-lg transition-shadow">
                            <CardHeader className="pb-3">
                                <CardTitle className="flex items-center gap-2 text-lg">
                                    <Users className="h-5 w-5 text-blue-600" />
                                    Gerenciar Usuários
                                </CardTitle>
                            </CardHeader>
                            <CardContent>
                                <p className="text-sm text-gray-600 mb-4">
                                    Gerencie roles e permissões dos usuários do sistema
                                </p>
                                <Link href="/user-management">
                                    <Button className="w-full">
                                        <UserCheck className="h-4 w-4 mr-2" />
                                        Acessar Gerenciamento
                                    </Button>
                                </Link>
                            </CardContent>
                        </Card>
                    )}

                    {/* Card Voluntários - admin, diretor e coordenador */}
                    {permissions.view_voluntarios && (
                        <Card className="hover:shadow-lg transition-shadow">
                            <CardHeader className="pb-3">
                                <CardTitle className="flex items-center gap-2 text-lg">
                                    <Users className="h-5 w-5 text-green-600" />
                                    Gerenciar Voluntários
                                </CardTitle>
                            </CardHeader>
                            <CardContent>
                                <p className="text-sm text-gray-600 mb-4">
                                    Gerencie voluntários do sistema
                                </p>
                                <Link href="/voluntarios">
                                    <Button className="w-full">
                                        <Users className="h-4 w-4 mr-2" />
                                        Acessar Voluntários
                                    </Button>
                                </Link>
                            </CardContent>
                        </Card>
                    )}

                    {/* Card Hospitais - admin, diretor e coordenador */}
                    {permissions.view_hospitais && (
                        <Card className="hover:shadow-lg transition-shadow">
                            <CardHeader className="pb-3">
                                <CardTitle className="flex items-center gap-2 text-lg">
                                    <Settings className="h-5 w-5 text-purple-600" />
                                    Gerenciar Hospitais
                                </CardTitle>
                            </CardHeader>
                            <CardContent>
                                <p className="text-sm text-gray-600 mb-4">
                                    Gerencie hospitais parceiros
                                </p>
                                <Link href="/hospitais">
                                    <Button className="w-full">
                                        <Settings className="h-4 w-4 mr-2" />
                                        Acessar Hospitais
                                    </Button>
                                </Link>
                            </CardContent>
                        </Card>
                    )}

                    {/* Card Visitas - todos podem acessar */}
                    {permissions.view_visitas && (
                        <Card className="hover:shadow-lg transition-shadow">
                            <CardHeader className="pb-3">
                                <CardTitle className="flex items-center gap-2 text-lg">
                                    <Users className="h-5 w-5 text-orange-600" />
                                    Gerenciar Visitas
                                </CardTitle>
                            </CardHeader>
                            <CardContent>
                                <p className="text-sm text-gray-600 mb-4">
                                    Gerencie visitas aos hospitais
                                </p>
                                <Link href="/visitas">
                                    <Button className="w-full">
                                        <Users className="h-4 w-4 mr-2" />
                                        Acessar Visitas
                                    </Button>
                                </Link>
                            </CardContent>
                        </Card>
                    )}

                    {/* Card Agendar Visita - todos podem acessar */}
                    {permissions.create_visitas && (
                        <Card className="hover:shadow-lg transition-shadow">
                            <CardHeader className="pb-3">
                                <CardTitle className="flex items-center gap-2 text-lg">
                                    <Settings className="h-5 w-5 text-red-600" />
                                    Agendar Visita
                                </CardTitle>
                            </CardHeader>
                            <CardContent>
                                <p className="text-sm text-gray-600 mb-4">
                                    Agende uma nova visita
                                </p>
                                <Link href="/visitas/agendar">
                                    <Button className="w-full">
                                        <Settings className="h-4 w-4 mr-2" />
                                        Agendar Nova Visita
                                    </Button>
                                </Link>
                            </CardContent>
                        </Card>
                    )}
                </div>

                {/* Área principal com placeholder */}
                <div className="relative min-h-[100vh] flex-1 overflow-hidden rounded-xl border border-sidebar-border/70 md:min-h-min dark:border-sidebar-border">
                    <PlaceholderPattern className="absolute inset-0 size-full stroke-neutral-900/20 dark:stroke-neutral-100/20" />
                </div>
            </div>
        </AppLayout>
    );
}
