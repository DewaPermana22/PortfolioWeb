<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Model;

#[Fillable(['experience_id', 'attachment'])]
class ExperienceAttachment extends Model
{
    public function experience()
    {
        return $this->belongsTo(Experience::class);
    }
}
