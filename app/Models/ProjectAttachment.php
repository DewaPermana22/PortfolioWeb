<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Model;

#[Fillable(['project_id', 'attachment', 'public_id'])]
class ProjectAttachment extends Model
{
    public function project()
    {
        return $this->belongsTo(Project::class);
    }
}
