<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Model;

#[Fillable(['achievement_id', 'attachment', 'public_id'])]
class AchievementAttachment extends Model
{
    public function achievement()
    {
        return $this->belongsTo(Achievement::class);
    }
    
}
