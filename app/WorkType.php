<?php

namespace App;

enum WorkType: string
{
    case REMOTE = 'remote';
    case ONSITE = 'onsite';

    public static function options(): array
    {
        return array_map(fn($case) => [
            'value' => $case->value,
            'label' => ucwords($case->value)
        ], self::cases());
    }
}
