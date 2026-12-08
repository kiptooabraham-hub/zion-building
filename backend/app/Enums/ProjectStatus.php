<?php

namespace App\Enums;

enum ProjectStatus: string
{
    case UPCOMING = 'Upcoming';

    case ONGOING = 'Ongoing';

    case COMPLETED = 'Completed';
}