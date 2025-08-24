
import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import { Button } from '@/components/ui/button';
import { Head, Link, useForm } from '@inertiajs/react';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Cadastrar Hospital',
        href: '/hospitais/cadastrar',
    },
];

export default function Index() { 

    const {data,setData, post, processing, errors} = useForm({
        hospital:'',
    })
    
    const handleSubmit = (e: React.FormEvent) =>{
        e.preventDefault();
        post(route('hospitais.store'));
    }

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Cadastrar hospital" />
            <div className="w-8/12 p-4">
                <form onSubmit={handleSubmit} className='space-y-4'>
                    <div className='gap-1.5'>
                        <Label htmlFor="nome do hospital">
                            <Input placeholder='Nome do Hospital' value={data.hospital} onChange={(e) => setData('hospital',e.target.value )}></Input>
                        </Label>
                    </div>
                    <Button type="submit">Salvar</Button>
                </form>
            </div>
        </AppLayout>
    );
}
