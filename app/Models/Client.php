<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Model;

#[Fillable(['name', 'email', 'phone_number'])]

class Client extends Model
{
    public function contracts()
    {
        return $this->hasMany(Contract::class, 'client_id');
    }
}
