<?php

use App\Models\Setting;
use Illuminate\Database\Migrations\Migration;

return new class extends Migration
{
    /**
     * Correct common misspellings of the brand name in persisted site settings (ZAINAP → ZAYNAP).
     */
    public function up(): void
    {
        $row = Setting::query()->where('key', 'site')->first();
        if ($row === null || ! is_array($row->value)) {
            return;
        }

        $value = $row->value;
        if (! isset($value['title']) || ! is_string($value['title'])) {
            return;
        }

        $map = [
            'ZAINAP' => 'ZAYNAP',
            'Zainap' => 'ZAYNAP',
            'zainap' => 'ZAYNAP',
            'Zaynap' => 'ZAYNAP',
            'zaynap' => 'ZAYNAP',
        ];

        $title = $value['title'];
        foreach ($map as $wrong => $right) {
            $title = str_replace($wrong, $right, $title);
        }

        if ($title === $value['title']) {
            return;
        }

        $value['title'] = $title;
        $row->update(['value' => $value]);
    }

    public function down(): void
    {
        // intentional typo correction — not reversed
    }
};
