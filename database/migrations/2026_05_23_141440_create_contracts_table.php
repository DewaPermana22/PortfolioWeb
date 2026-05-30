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
        Schema::create('contracts', function (Blueprint $table) {
            $table->id();
            $table->string('contract_name');
            $table->foreignId('client_id')->constrained('clients')->cascadeOnDelete();
            $table->date('start_date');
            $table->date('due_date');
            $table->text('description')->nullable();
            $table->foreignId('service_id')->constrained('services')->cascadeOnDelete();
            $table->bigInteger('fee');
            $table->enum('payment_method', ['cash', 'qris', 'transfer'])->nullable();
            $table->enum('wallet_or_bank', ['bri', 'gopay', 'dana', 'bank_jago',])->nullable();
            $table->enum('payment_status', ['unpaid', 'partialy_paid', 'completed'])->default('unpaid');
            $table->boolean('is_completed')->default(false);
            $table->timestamps();
            $table->softDeletes();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('contracts');
    }
};
