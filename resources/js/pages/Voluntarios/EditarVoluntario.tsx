
import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import { Button } from '@/components/ui/button';
import { Head, Link, useForm } from '@inertiajs/react';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { CircleAlert, Terminal } from 'lucide-react';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Editar voluntário',
        href: '/voluntarios/EditarVoluntario',
    },
];

interface Voluntario{
    id: number,
    nomeVoluntario: string,
    nomeDoutor: string,
}

interface Props{
    voluntario: Voluntario
}


export default function Editar({voluntario} : Props) { 

    const {data,setData, put, processing, errors} = useForm({
        nomeVoluntario: voluntario.nomeVoluntario,
        nomeDoutor:voluntario.nomeDoutor,
    })
    
    const handleUpdate = (e: React.FormEvent) =>{
        e.preventDefault();
        put(route('voluntarios.update', voluntario.id))
    }

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Editar voluntário" />
            <div className="w-8/12 p-4">
                <form onSubmit={handleUpdate} className='space-y-4'>
                    {Object.keys(errors).length>0 &&(
                        <Alert>
                            <CircleAlert /> 
                            <AlertTitle>Atenção!</AlertTitle>
                            <AlertDescription>
                                <ul>
                                    {Object.entries(errors).map(([key, message]) =>(
                                        <li key={key}>{message as string}</li>
                                    ))}
                                </ul>
                            </AlertDescription>
                            </Alert>
                    )}


                    <div className='gap-1.5'>
                        <Label htmlFor="nome do voluntario">
                            <Input placeholder='Nome do voluntário' value={data.nomeVoluntario} onChange={(e) => setData('nomeVoluntario',e.target.value )}></Input>
                        </Label>
                    </div>
                    <div className='gap-1.5'>
                        <Label htmlFor="nome do doutor">
                            <Input placeholder='Nome do Doutor' value={data.nomeDoutor} onChange={(e) => setData('nomeDoutor',e.target.value )}></Input>
                        </Label>
                    </div>
                    <Button disabled={processing} type="submit">Salvar</Button>
                </form>
            </div>
        </AppLayout>
    );
}
