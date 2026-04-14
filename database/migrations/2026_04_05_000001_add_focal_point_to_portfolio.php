<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('portfolio_images', function (Blueprint $table) {
            $table->unsignedTinyInteger('focal_x')->default(50)->after('sort_order');
            $table->unsignedTinyInteger('focal_y')->default(50)->after('focal_x');
        });

        Schema::table('portfolio_projects', function (Blueprint $table) {
            $table->unsignedTinyInteger('cover_focal_x')->default(50)->after('cover_image');
            $table->unsignedTinyInteger('cover_focal_y')->default(30)->after('cover_focal_x');
        });
    }

    public function down(): void
    {
        Schema::table('portfolio_images', function (Blueprint $table) {
            $table->dropColumn(['focal_x', 'focal_y']);
        });

        Schema::table('portfolio_projects', function (Blueprint $table) {
            $table->dropColumn(['cover_focal_x', 'cover_focal_y']);
        });
    }
};
