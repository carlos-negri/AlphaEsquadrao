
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
        title: 'Cadastrar voluntário',
        href: '/voluntarios/CadastrarVoluntarios',
    },
];

export default function Index() { 

    const {data,setData, post, processing, errors} = useForm({
        nomeVoluntario:'',
        nomeDoutor:''
    })
    
    const handleSubmit = (e: React.FormEvent) =>{
        e.preventDefault();
        post(route('voluntarios.store'));
    }

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Cadastrar voluntário" />
            <div className="w-8/12 p-4">
                <form onSubmit={handleSubmit} className='space-y-4'>

                    {Object.keys(errors).length>0 &&(
                        <Alert>
                            <CircleAlert /> 
                            <AlertTitle>Cuidado!</AlertTitle>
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
                            <Input placeholder='Nome do Voluntário' value={data.nomeVoluntario} onChange={(e) => setData('nomeVoluntario',e.target.value )}></Input>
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
