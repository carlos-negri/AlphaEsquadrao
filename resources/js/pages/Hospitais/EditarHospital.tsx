
import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import { Button } from '@/components/ui/button';
import { Head, Link, useForm } from '@inertiajs/react';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { CircleAlert } from 'lucide-react';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Editar hospital',
        href: '/hospitais/EditarHospital',
    },
];

interface Hospital{
    id: number,
    hospital: string
}

interface Props{
    hospital: Hospital
}


export default function Editar({hospital} : Props) { 

    const {data,setData, put, processing, errors} = useForm({
        hospital: hospital.hospital,
    })
    
    const handleUpdate = (e: React.FormEvent) =>{
        e.preventDefault();
        put(route('hospitais.update', hospital.id))
    }

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Editar hospital" />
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
                        <Label htmlFor="nome do hospital">
                            <Input placeholder='Nome do hospital' value={data.hospital} onChange={(e) => setData('hospital',e.target.value )}></Input>
                        </Label>
                    </div>
                    <Button disabled={processing} type="submit">Salvar</Button>
                </form>
            </div>
        </AppLayout>
    );
}
