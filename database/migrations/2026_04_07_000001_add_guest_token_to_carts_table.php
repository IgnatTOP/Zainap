<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        if (Schema::getConnection()->getDriverName() === 'sqlite') {
            DB::statement('
                CREATE TABLE carts_new (
                    id INTEGER PRIMARY KEY AUTOINCREMENT NOT NULL,
                    user_id INTEGER NULL,
                    guest_token VARCHAR NULL,
                    created_at DATETIME NULL,
                    updated_at DATETIME NULL,
                    CONSTRAINT carts_new_user_id_foreign FOREIGN KEY (user_id) REFERENCES users (id) ON DELETE CASCADE
                )
            ');

            DB::statement('
                INSERT INTO carts_new (id, user_id, created_at, updated_at)
                SELECT id, user_id, created_at, updated_at
                FROM carts
            ');

            Schema::drop('carts');
            Schema::rename('carts_new', 'carts');

            Schema::table('carts', function (Blueprint $table) {
                $table->unique('user_id');
                $table->unique('guest_token');
            });

            return;
        }

        Schema::table('carts', function (Blueprint $table) {
            $table->dropForeign(['user_id']);
            $table->dropUnique('carts_user_id_unique');
        });

        Schema::table('carts', function (Blueprint $table) {
            $table->unsignedBigInteger('user_id')->nullable()->change();
            $table->string('guest_token')->nullable()->unique()->after('user_id');
            $table->unique('user_id');
            $table->foreign('user_id')->references('id')->on('users')->cascadeOnDelete();
        });
    }

    public function down(): void
    {
        if (Schema::getConnection()->getDriverName() === 'sqlite') {
            DB::statement('
                CREATE TABLE carts_old (
                    id INTEGER PRIMARY KEY AUTOINCREMENT NOT NULL,
                    user_id INTEGER NOT NULL,
                    created_at DATETIME NULL,
                    updated_at DATETIME NULL,
                    CONSTRAINT carts_old_user_id_foreign FOREIGN KEY (user_id) REFERENCES users (id) ON DELETE CASCADE
                )
            ');

            DB::statement('
                INSERT INTO carts_old (id, user_id, created_at, updated_at)
                SELECT id, user_id, created_at, updated_at
                FROM carts
                WHERE user_id IS NOT NULL
            ');

            Schema::drop('carts');
            Schema::rename('carts_old', 'carts');

            Schema::table('carts', function (Blueprint $table) {
                $table->unique('user_id');
            });

            return;
        }

        Schema::table('carts', function (Blueprint $table) {
            $table->dropForeign(['user_id']);
            $table->dropUnique(['guest_token']);
            $table->dropUnique(['user_id']);
            $table->dropColumn('guest_token');
        });

        Schema::table('carts', function (Blueprint $table) {
            $table->unsignedBigInteger('user_id')->nullable(false)->change();
            $table->unique('user_id');
            $table->foreign('user_id')->references('id')->on('users')->cascadeOnDelete();
        });
    }
};
