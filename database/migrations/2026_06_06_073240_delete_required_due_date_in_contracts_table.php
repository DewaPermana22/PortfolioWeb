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
        if (Schema::hasTable('contracts')) {
            Schema::table('contracts', function (Blueprint $table) {
                if (Schema::hasColumn('contracts', 'due_date')) {
                    $table->date('due_date')->nullable()->change();
                }

                if (!Schema::hasColumn('contracts', 'complete_date')) {
                    $table->date('complete_date')->nullable()->after('due_date');
                }
            });
        }
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        if (Schema::hasTable('contracts')) {
            Schema::table('contracts', function (Blueprint $table) {
                
                if (Schema::hasColumn('contracts', 'due_date')) {
                    $table->date('due_date')->nullable(false)->change();
                }

                if (Schema::hasColumn('contracts', 'complete_date')) {
                    $table->dropColumn('complete_date');
                }
            });
        }
    }
};