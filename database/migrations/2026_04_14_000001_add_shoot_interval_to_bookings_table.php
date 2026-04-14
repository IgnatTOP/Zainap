<?php

use Carbon\Carbon;
use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        if (! Schema::hasColumn('bookings', 'shoot_starts_at')) {
            Schema::table('bookings', function (Blueprint $table) {
                $table->timestamp('shoot_starts_at')->nullable();
                $table->timestamp('shoot_ends_at')->nullable();
            });
        }

        $tz = config('app.timezone');

        $rows = DB::table('bookings')->whereNull('shoot_starts_at')->get();
        foreach ($rows as $row) {
            $service = DB::table('services')->where('id', $row->service_id)->first();
            if ($service === null) {
                continue;
            }
            $dateStr = Carbon::parse($row->shoot_date)->format('Y-m-d');
            $start = Carbon::parse($dateStr.' '.$row->shoot_time, $tz);
            $end = $start->copy()->addMinutes((int) $service->duration_minutes);
            DB::table('bookings')->where('id', $row->id)->update([
                'shoot_starts_at' => $start,
                'shoot_ends_at' => $end,
            ]);
        }
    }

    public function down(): void
    {
        Schema::table('bookings', function (Blueprint $table) {
            $table->dropColumn(['shoot_starts_at', 'shoot_ends_at']);
        });
    }
};
