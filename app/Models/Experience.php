<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

#[Fillable(
    [
        'job_position',
        'company_name',
        'company_location',
        'job_type',
        'work_type',
        'description',
        'start_date',
        'end_date'
    ]
)]

class Experience extends Model
{
    use SoftDeletes;

    public function attachments()
    {
        return $this->hasMany(ExperienceAttachment::class);
    }
}
