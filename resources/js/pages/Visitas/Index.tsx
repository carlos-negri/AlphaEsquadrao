
import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import { Button } from '@/components/ui/button';
import { Head, Link } from '@inertiajs/react';
import { useForm, usePage } from '@inertiajs/react';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Check, Megaphone, Trash, Pencil } from 'lucide-react';
import {
    Table,
    TableBody,
    TableCaption,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table"



const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Visitas',
        href: '/visitas',
    },
];

interface Voluntario {
    id: number;
    nomeDoutor: string;
    nomeVoluntario: string;
}

interface Hospital {
    id: number;
    hospital: string;
}

interface Visita {
    id: number;
    hospitalRel: Hospital;
    doutores: Voluntario[];
    paisanaRel?: Voluntario;
    data_visita: string;
    hora_visita: string;
}

interface PageProps {
    flash: {
        message?: string
    }
    visitas: Visita[]
}

export default function Index() {

    

    const { visitas, flash } = usePage().props as PageProps;

    const {processing, delete: destroy} = useForm();

    console.log(visitas);

    const handleDelete = (id: number) => { 
        if (confirm(`Você deseja apagar essa visita?`)) {
        destroy(route('visitas.destroy', id));
        }
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Visitas" />
            <div className="flex h-full flex-1 flex-col gap-4 rounded-xl p-4 overflow-x-auto">
                <Link href={route('visitas.agendar')}><Button>Agendar visita</Button></Link>
            </div>
            <div className='m-4'>
                <div>
                    {flash.message && (
                        <Alert>
                            <Megaphone />
                            <AlertTitle>Atenção!</AlertTitle>
                            <AlertDescription>
                                {flash.message}
                            </AlertDescription>
                        </Alert>
                    )}
                </div>
            </div>
            {visitas.length > 0 && (
                <div className='m-4'>
                    <Table>
                        <TableCaption>Visitas agendadas: {visitas.length}</TableCaption>
                        <TableHeader>
                            <TableRow>
                                <TableHead className="w-[100px]">Nome do hospital</TableHead>
                                <TableHead>Doutor 1</TableHead>
                                <TableHead>Doutor 2</TableHead>
                                <TableHead>Doutor 3</TableHead>
                                <TableHead>Paisana</TableHead>
                                <TableHead className='text-center'>Ações</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {visitas.map((visita) => (
                                <TableRow key={visita.id}>
                                    <TableCell className="font-medium">{visita.hospital_rel?.hospital || '-'}</TableCell>
                                    <TableCell>{visita.doutores[0]?.nomeDoutor || '-'}</TableCell>
                                    <TableCell>{visita.doutores[1]?.nomeDoutor || '-'}</TableCell>
                                    <TableCell>{visita.doutores[2]?.nomeDoutor || '-'}</TableCell>
                                    <TableCell>{visita.paisana_rel?.nomeVoluntario || '-'}</TableCell>
                                    <TableCell className="text-center">
                                        <Button onClick={() => handleDelete(visita.id)} className="m-2 text-white bg-red-500 hover:bg-red-700">
                                            <Trash />
                                        </Button>
                                        {/* <Link href={route('visitas.edit', visita.id)}>
                                            <Button className="text-white bg-yellow-500 hover:bg-yellow-700">
                                                <Pencil />
                                            </Button>
                                        </Link> */}
                                    </TableCell>
                                </TableRow>
                            ))}

                        </TableBody>
                    </Table>
                </div>

            )}
        </AppLayout>
        
    );
}
