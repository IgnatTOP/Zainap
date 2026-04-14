<?php

namespace App\Enums;

enum ShopOrderStatus: string
{
    case New = 'new';
    case Confirmed = 'confirmed';
    case Processing = 'processing';
    case ReadyOrShipped = 'ready_or_shipped';
    case Completed = 'completed';
    case Cancelled = 'cancelled';
}
