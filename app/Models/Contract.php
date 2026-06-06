<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

#[Fillable(
    [
        'contract_name',
        'client_id',
        'service_id',
        'start_date',
        'due_date',
        'description',
        'fee',
        'payment_method',
        'wallet_or_bank',
        'payment_status',
        'is_completed',
        'complete_date',
    ]
)]
class Contract extends Model
{
    use SoftDeletes;
    //

    public function service()
    {
        return $this->belongsTo(Services::class, 'service_id');
    }

    public function client(){
        return $this->belongsTo(Client::class, 'client_id');
    }
}
