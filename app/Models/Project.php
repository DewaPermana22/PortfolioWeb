<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsToMany;
use Illuminate\Database\Eloquent\SoftDeletes;

#[Fillable(['name', 'description', 'url', 'attachment', 'service_id'])]

class Project extends Model
{
    use SoftDeletes;
    public function techStacks(): BelongsToMany
    {
        return $this->belongsToMany(Stack::class, 'project_stacks')
            ->withTimestamps();
    }
    public function attachments()
    {
        return $this->hasMany(ProjectAttachment::class);
    }

    public function services()
    {
        return $this->belongsTo(Services::class, 'service_id');
    }
}
