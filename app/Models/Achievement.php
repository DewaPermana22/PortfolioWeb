<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

#[Fillable(['name', 'description', 'icon', 'issued_date', 'issued_by'])]
class Achievement extends Model
{
    use SoftDeletes;

    public function attachments()
    {
        return $this->hasMany(AchievementAttachment::class);
    }
}
