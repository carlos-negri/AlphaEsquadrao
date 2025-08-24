<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::table('visitas', function (Blueprint $table) {
            $table->foreignId('paisana_id')
                  ->nullable()
                  ->constrained('voluntarios')
                  ->onDelete('set null')
                  ->after('hora_visita');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('visitas', function (Blueprint $table) {
            $table->dropForeign(['paisana_id']);
            $table->dropColumn('paisana_id');
        });
    }
};
