import { dashboard } from '@/routes';
import { Users, FolderKanban, Wrench, Award } from "lucide-react";
import StatCard from '@/components/stat_card';
import { Head } from '@inertiajs/react';
import { VisitorChart } from '@/components/data/visitor-chart';

export default function DashboardWidgets() {
    return (
        /*
          1. Mengubah section menjadi flex container dengan tinggi minimal memenuhi layar (min-h-screen).
          2. p-6 memberikan padding 24px di semua sisi.
          3. 'min-h-[calc(100vh-3rem)]' atau disesuaikan dengan layout wrapper utama Anda (jika ada navbar atas).
        */
        <section className="flex flex-col min-h-[calc(100vh-48px)] p-6 box-border">
            <Head title="Dashboard" />

            {/*
              Mengganti style inline menjadi utility class Tailwind.
              flex-1 di sini memaksa div ini mengambil seluruh ruang vertikal halaman,
              dan flex-col membuat anak-anaknya (StatCard grid dan VisitorChart) tersusun ke bawah.
            */}
            <div className="flex flex-col flex-1 gap-4">

                {/* Bagian StatCard (Tingginya akan otomatis pas sesuai konten kartu) */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 shrink-0">
                    <StatCard iconName={FolderKanban} label="Projects" value="12" subvalue="3 aktif" />
                    <StatCard iconName={Wrench} label="Tech Stack" value="24" subvalue="digunakan" />
                    <StatCard iconName={Users} label="Pengunjung" value="8.4k" subvalue="bulan ini" />
                    <StatCard iconName={Award} label="Achievements" value="7" subvalue="diperoleh" />
                </div>

                {/*
                  VISITOR CHART: Sekarang sukses melar mengisi sisa ruang bawah layar
                  karena parent-nya sudah flex-1 dan flex-col!
                */}
                <div className="flex-1 min-h-[300px]">
                    <VisitorChart />
                </div>

            </div>
        </section>
    );
}

DashboardWidgets.layout = {
    breadcrumbs: [
        {
            title: 'Dashboard',
            href: dashboard(),
        },
    ],
};
