import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import { Button } from '@/components/ui/button';
import { Head, useForm, usePage } from '@inertiajs/react';
import { Label } from '@/components/ui/label';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select"
import { Input } from '@/components/ui/input';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Agendar visita',
        href: '/visitas/agendar',
    },
];

interface Hospital{
    id: number,
    hospital: string,
}

interface Voluntario{
    id: number,
    nomeVoluntario: string,
    nomeDoutor: string,
}

interface PageProps{
    flash:{
        message?: string
    }
    hospitais: Hospital[]
    voluntarios: Voluntario[]
}

export default function Index() {

    const { hospitais, voluntarios, flash } = usePage().props as PageProps;

    const { data, setData, post, processing, errors } = useForm({
        hospital: '',
        doutor1: '',
        doutor2: '',
        doutor3: '',
        paisana: '',
        data_visita:'',
        hora_visita:'',
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        post(route('visitas.store'));
    }

    // função para filtrar voluntários que ainda não foram selecionados
    const availableVoluntarios = (exclude: string[]) =>
        voluntarios.filter(v => !exclude.includes(String(v.id)));

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Agendar visita" />
            <div className="w-8/12 p-4">
                <form onSubmit={handleSubmit} className='space-y-4'>

                    <div>
                        <Label>Hospital</Label>
                        <Select
                            value={data.hospital}
                            onValueChange={(value) => setData('hospital', value)}
                        >
                            <SelectTrigger className="w-[500px]">
                                <SelectValue placeholder="Selecione o hospital" />
                            </SelectTrigger>
                            <SelectContent>
                                {hospitais.map(h => (
                                    <SelectItem key={h.id} value={String(h.id)}>
                                        {h.hospital}
                                    </SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                    </div>


                    <div>
                        <Label>Doutor 1</Label>
                        <Select
                            value={data.doutor1}
                            onValueChange={(value) => setData('doutor1', value)}
                        >
                            <SelectTrigger className="w-[500px]">
                                <SelectValue placeholder="Selecione o Doutor 1" />
                            </SelectTrigger>
                            <SelectContent>
                                {availableVoluntarios([data.doutor2, data.doutor3, data.paisana])
                                    .map(v => (
                                    <SelectItem key={v.id} value={String(v.id)}>
                                        {v.nomeDoutor} ({v.nomeVoluntario})
                                    </SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                    </div>


                    <div>
                        <Label>Doutor 2</Label>
                        <Select
                            value={data.doutor2}
                            onValueChange={(value) => setData('doutor2', value)}
                        >
                            <SelectTrigger className="w-[500px]">
                                <SelectValue placeholder="Selecione o Doutor 2" />
                            </SelectTrigger>
                            <SelectContent>
                                {availableVoluntarios([data.doutor1, data.doutor3, data.paisana])
                                    .map(v => (
                                    <SelectItem key={v.id} value={String(v.id)}>
                                        {v.nomeDoutor} ({v.nomeVoluntario})
                                    </SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                    </div>

                    <div>
                        <Label>Doutor 3 (opcional)</Label>
                        <Select
                            value={data.doutor3}
                            onValueChange={(value) => setData('doutor3', value)}
                        >
                            <SelectTrigger className="w-[500px]">
                                <SelectValue placeholder="Selecione o Doutor 3" />
                            </SelectTrigger>
                            <SelectContent>
                                {availableVoluntarios([data.doutor1, data.doutor2, data.paisana])
                                    .map(v => (
                                    <SelectItem key={v.id} value={String(v.id)}>
                                        {v.nomeDoutor} ({v.nomeVoluntario})
                                    </SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                    </div>


                    <div>
                        <Label>Voluntário à paisana (opcional)</Label>
                        <Select
                            value={data.paisana}
                            onValueChange={(value) => setData('paisana', value)}
                        >
                            <SelectTrigger className="w-[500px]">
                                <SelectValue placeholder="Selecione o voluntário à paisana (se houver)" />
                            </SelectTrigger>
                            <SelectContent>
                                {availableVoluntarios([data.doutor1, data.doutor2, data.doutor3])
                                    .map(v => (
                                    <SelectItem key={v.id} value={String(v.id)}>
                                        {v.nomeVoluntario}
                                    </SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                    </div>

                    <div>
                        <Label>Data da visita</Label>
                        <Input
                            type="date"
                            value={data.data_visita || ''}
                            onChange={(e) => setData('data_visita', e.target.value)}
                            className="w-[250px]"
                        />
                    </div>

                    <div>
                        <Label>Hora da visita</Label>
                        <Input
                            type="time"
                            value={data.hora_visita || ''}
                            onChange={(e) => setData('hora_visita', e.target.value)}
                            className="w-[250px]"
                        />
                    </div>

                    <Button type="submit" disabled={processing}>Salvar</Button>
                </form>
            </div>
        </AppLayout>
    );
}
