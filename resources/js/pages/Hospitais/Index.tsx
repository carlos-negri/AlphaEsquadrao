
import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import { Button } from '@/components/ui/button';
import { Head, Link, useForm, usePage } from '@inertiajs/react';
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
        title: 'Hospitais',
        href: '/hospitais',
    },
];

interface Hospital{
    id: number,
    hospital: string,
}

interface PageProps{
    flash:{
        message?: string
    }
    hospitais: Hospital[]
    }


    
    

    export default function Index() { 

    const { hospitais, flash } = usePage().props as PageProps;

    const {processing, delete: destroy} = useForm();

    const handleDelete = (id: number, hospital: string) => { 
        if (confirm(`Você deseja apagar o hospital ${hospital}?`)) {
        destroy(route('hospitais.destroy', id));
        }
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Hospitais" />
            <div className="p-5">
                <Link href={route('hospitais.cadastrar')}><Button>Cadastrar hospital</Button></Link>
            </div>
            <div className='m-4'>
                <div>
                    {flash.message && (
                        <Alert>
                            <Megaphone  />
                                <AlertTitle>Atenção!</AlertTitle>
                                <AlertDescription>
                                    {flash.message}
                                </AlertDescription>
                        </Alert>
                    )}
                </div>
            </div>
            {hospitais.length>0 && (
                <div className='m-4'>
                    <Table>
                        <TableCaption>Hospitais cadastrados: {hospitais.length}</TableCaption>
                        <TableHeader>
                            <TableRow>
                            <TableHead className="w-[100px]">Nome do hospital</TableHead>
                            <TableHead>Nº de visitas realizadas</TableHead>
                            <TableHead className='text-center'>Ações</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {hospitais.map((hospital) =>(
                            <TableRow key={hospital.id}>
                            <TableCell className="font-medium mr-10">{hospital.hospital}</TableCell>
                            <TableCell>##</TableCell>
                            <TableCell className='text-center'>
                                <Button disabled={processing} onClick={() => handleDelete(hospital.id, hospital.hospital)} className='m-2 text-white bg-red-500 hover:bg-red-700'><Trash /></Button>
                                <Link href={route('hospitais.edit',hospital.id)}><Button disabled={processing} className='text-white bg-yellow-500 hover:bg-yellow-700'><Pencil /></Button></Link>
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
