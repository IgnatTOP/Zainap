<?php

namespace App\Enums;

enum BookingStatus: string
{
    case New = 'new';
    case AwaitingPayment = 'awaiting_payment';
    case Confirmed = 'confirmed';
    case InProgress = 'in_progress';
    case ShotCompleted = 'shot_completed';
    case MaterialsReady = 'materials_ready';
    case Completed = 'completed';
    case Cancelled = 'cancelled';
}
