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
        if (Schema::hasTable('resumes')) {
            Schema::table('resumes', function (Blueprint $table) {
                $table->string('public_id')->nullable()->after('file_path');
            });
        }

        if (Schema::hasTable('project_attachments')) {
            Schema::table('project_attachments', function (Blueprint $table) {
                $table->string('public_id')->nullable()->after('attachment');
            });
        }

        if (Schema::hasTable('experience_attachments')) {
            Schema::table('experience_attachments', function (Blueprint $table) {
                $table->string('public_id')->nullable()->after('attachment');
            });
        }

        if (Schema::hasTable('achievement_attachments')) {
            Schema::table('achievement_attachments', function (Blueprint $table) {
                $table->string('public_id')->nullable()->after('attachment');
            });
        }
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        if (Schema::hasTable('resumes')) {
            Schema::table('resumes', function (Blueprint $table) {
                $table->dropColumn('public_id');
            });
        }

        if (Schema::hasTable('project_attachments')) {
            Schema::table('project_attachments', function (Blueprint $table) {
                $table->dropColumn('public_id');
            });
        }

        if (Schema::hasTable('experience_attachments')) {
            Schema::table('experience_attachments', function (Blueprint $table) {
                $table->dropColumn('public_id');
            });
        }

        if (Schema::hasTable('achievement_attachments')) {
            Schema::table('achievement_attachments', function (Blueprint $table) {
                $table->dropColumn('public_id');
            });
        }
    }
};
