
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
        title: 'Voluntários',
        href: '/voluntarios',
    },
];

interface Voluntario{
    id: number,
    nomeVoluntario: string,
    nomeDoutor: string,
}

interface PageProps{
    flash:{
        message?: string
    }
    voluntarios: Voluntario[]
    }

export default function Index() { 
    
    const { voluntarios, flash } = usePage().props as PageProps;

    const {processing, delete: destroy} = useForm();

    const handleDelete = (id: number, nomeVoluntario: string) => { 
        if (confirm(`Você deseja apagar o(a) voluntário(a) ${nomeVoluntario}?`)) {
        destroy(route('voluntarios.destroy', id));
        }
    };
    
    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Voluntários" />
            <div className='p-5'>
                <Link href={route('voluntarios.cadastrar')}><Button>Cadastrar Voluntário</Button></Link>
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
            {voluntarios.length>0 && (
                <div className='m-4'>
                    <Table>
                        <TableCaption>Voluntários cadastrados: {voluntarios.length}</TableCaption>
                        <TableHeader>
                            <TableRow>
                            <TableHead className="w-[100px]">Nome do voluntário</TableHead>
                            <TableHead>Nome do doutor</TableHead>
                            <TableHead className='text-center'>Ações</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {voluntarios.map((voluntario) =>(
                            <TableRow key={voluntario.id}>
                            <TableCell className="font-medium mr-10">{voluntario.nomeVoluntario}</TableCell>
                            <TableCell>{voluntario.nomeDoutor}</TableCell>
                            <TableCell className='text-center'>
                                <Button disabled={processing} onClick={() => handleDelete(voluntario.id, voluntario.nomeVoluntario)} className='m-2 text-white bg-red-500 hover:bg-red-700'><Trash /></Button>
                                <Link href={route('voluntarios.edit',voluntario.id)}><Button disabled={processing} className='text-white bg-yellow-500 hover:bg-yellow-700'><Pencil /></Button></Link>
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
