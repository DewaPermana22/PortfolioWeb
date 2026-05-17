<?php

namespace App;

enum JobType: string
{
    case INTERNSHIP = 'internship';
    case FULLTIME = 'fulltime';
    case PARTTIME = 'part time';
    case FREEWAY = 'freeway';

    public static function options()
    {
        return array_map(fn($cases) => [
            'value' => $cases->value,
            'label' => ucwords($cases->value)
        ], self::cases());
    }
}
