<?php

namespace Database\Seeders;

use App\Enums\BookingStatus;
use App\Enums\PaymentStatus;
use App\Enums\ShopOrderStatus;
use App\Enums\UserRole;
use App\Models\Booking;
use App\Models\BookingStatusHistory;
use App\Models\Cart;
use App\Models\CartItem;
use App\Models\Payment;
use App\Models\PortfolioImage;
use App\Models\PortfolioProject;
use App\Models\Product;
use App\Models\ProductImage;
use App\Models\Service;
use App\Models\Setting;
use App\Models\ShopOrder;
use App\Models\ShopOrderItem;
use App\Models\Testimonial;
use App\Models\User;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use Illuminate\Support\Str;

class DatabaseSeeder extends Seeder
{
    use WithoutModelEvents;

    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        $reference = static fn (string $file): string => '/reference/'.$file;

        $admin = User::factory()->create([
            'name' => 'ZAYNAP YAMAN',
            'email' => 'admin@zainap.test',
            'role' => UserRole::Admin,
            'phone' => '+7 999 555-12-12',
            'bio' => 'Коммерческий fashion-фотограф и автор проекта.',
        ]);

        $client = User::factory()->create([
            'name' => 'Amina Client',
            'email' => 'client@zainap.test',
            'role' => UserRole::Client,
            'phone' => '+7 900 111-22-33',
        ]);

        $services = collect([
            [
                'title' => 'Fashion editorial',
                'slug' => 'fashion-editorial',
                'price' => 45000,
                'duration_minutes' => 180,
                'short_description' => 'Съёмка для брендов и модельных тестов с продуманной стилизацией.',
                'description' => 'Полноценная fashion-съёмка под ключ: moodboard, команда, продакшн и ретушь.',
                'includes' => ['Креативная концепция', 'Moodboard', 'Ретушь 12 кадров'],
                'sort_order' => 1,
            ],
            [
                'title' => 'Campaign capsule',
                'slug' => 'campaign-capsule',
                'price' => 68000,
                'duration_minutes' => 240,
                'short_description' => 'Кампейн для запуска коллекции или сезонного дропа.',
                'description' => 'Подходит брендам, которым нужен выразительный визуальный язык для продаж и PR.',
                'includes' => ['Команда специалистов', 'Продюсирование', 'Ретушь 20 кадров'],
                'sort_order' => 2,
            ],
            [
                'title' => 'Private portrait',
                'slug' => 'private-portrait',
                'price' => 22000,
                'duration_minutes' => 120,
                'short_description' => 'Авторский портрет с мягкой постановкой и персональным сценарием.',
                'description' => 'Персональная съёмка для личного бренда, соцсетей и деликатного визуального высказывания.',
                'includes' => ['Подбор образов', 'Консультация', 'Ретушь 8 кадров'],
                'sort_order' => 3,
            ],
        ])->map(fn (array $service) => Service::create($service));

        $projects = collect([
            [
                'title' => 'Nocturne Silk',
                'slug' => 'nocturne-silk',
                'excerpt' => 'Ночной fashion-кейс для камерной капсулы.',
                'subtitle' => 'Съёмка про свет, ткань и контролируемую драму.',
                'description' => 'Проект выстроен на контрасте холодного фона, хромированного света и пластики ткани. Главная задача — показать премиальность коллекции и оставить ощущение редакционного разворота.',
                'cover_image' => $reference('6.jpg'),
                'layout_template' => 'editorial-grid',
                'theme_background' => '#08090d',
                'theme_text' => '#f6efe2',
                'theme_accent' => '#8bf7d2',
                'seo_title' => 'Nocturne Silk | Портфолио',
                'seo_description' => 'Fashion editorial кейс фотографа Зайнап Яман.',
                'is_published' => true,
                'published_at' => now()->subDays(12),
                'sort_date' => now()->subDays(12),
            ],
            [
                'title' => 'Motion Knit',
                'slug' => 'motion-knit',
                'excerpt' => 'Динамичный lookbook для digital-витрины.',
                'subtitle' => 'Трикотаж в ритме резких теней и чистой геометрии.',
                'description' => 'Серия снимков для онлайн-каталога и соцсетей. Акцент на пластике материала, движении и читаемых силуэтах.',
                'cover_image' => $reference('7.jpg'),
                'layout_template' => 'three-by-three',
                'theme_background' => '#101319',
                'theme_text' => '#f8f6f0',
                'theme_accent' => '#ff9f68',
                'seo_title' => 'Motion Knit | Портфолио',
                'seo_description' => 'Lookbook проект для fashion-бренда.',
                'is_published' => true,
                'published_at' => now()->subDays(5),
                'sort_date' => now()->subDays(5),
            ],
        ])->map(function (array $project) use ($reference) {
            $created = PortfolioProject::create($project);

            $gallery = match ($created->slug) {
                'nocturne-silk' => ['2.jpg', '3.png', '4.png', '5.png', '8.jpg', '9.jpg'],
                'motion-knit' => ['7.jpg', '8.jpg', '9.jpg', '3.png', '4.png', '5.png'],
                default => ['2.jpg', '3.png', '4.png'],
            };

            collect($gallery)->values()->each(function (string $file, int $index) use ($created, $reference) {
                PortfolioImage::create([
                    'portfolio_project_id' => $created->id,
                    'path' => $reference($file),
                    'alt' => $created->title.' image '.($index + 1),
                    'sort_order' => $index + 1,
                    'width' => 1000,
                    'height' => 1300,
                ]);
            });

            return $created;
        });

        collect([
            [
                'author_name' => 'Mira',
                'content' => 'Съёмка получилась не просто красивой, а по-настоящему продающей. У нас вырос отклик на запуск коллекции.',
                'review_date' => now()->subMonth(),
                'sort_order' => 1,
            ],
            [
                'author_name' => 'Sofia',
                'content' => 'Очень редкий баланс между авторским стилем и дисциплиной продакшна. Всё спокойно, чётко и на высоком уровне.',
                'review_date' => now()->subWeeks(2),
                'sort_order' => 2,
            ],
            [
                'author_name' => 'Nadya',
                'content' => 'Люблю, как Зайнап работает с человеком в кадре. Даже сложная съёмка ощущалась естественно.',
                'review_date' => now()->subDays(9),
                'sort_order' => 3,
            ],
        ])->each(fn (array $testimonial) => Testimonial::create($testimonial));

        $products = collect([
            [
                'title' => 'Studio Notes Tee',
                'slug' => 'studio-notes-tee',
                'sku' => 'TEE-001',
                'price' => 3900,
                'short_description' => 'Плотная футболка с авторской графикой со съёмочной площадки.',
                'description' => 'Мини-мерч проекта: оверсайз-футболка из плотного хлопка, ограниченный тираж.',
                'stock' => 12,
            ],
            [
                'title' => 'Backstage Tote',
                'slug' => 'backstage-tote',
                'sku' => 'TOTE-001',
                'price' => 2400,
                'short_description' => 'Сумка для лукбуков, ноутбука и рабочих скетчей.',
                'description' => 'Текстильная сумка с длинными ручками и фирменной типографикой.',
                'stock' => 20,
            ],
        ])->map(function (array $product) use ($reference) {
            $created = Product::create($product);

            ProductImage::create([
                'product_id' => $created->id,
                'path' => $created->slug === 'studio-notes-tee'
                    ? $reference('8.jpg')
                    : $reference('9.jpg'),
                'alt' => $created->title,
                'sort_order' => 1,
            ]);

            return $created;
        });

        $booking = Booking::create([
            'user_id' => $client->id,
            'service_id' => $services->first()->id,
            'status' => BookingStatus::AwaitingPayment,
            'payment_status' => PaymentStatus::Pending,
            'customer_name' => $client->name,
            'customer_phone' => $client->phone,
            'customer_email' => $client->email,
            'shoot_date' => now()->addWeeks(2)->toDateString(),
            'shoot_time' => '14:00',
            'comment' => 'Нужны референсы с драматичным светом и минималистичной стилизацией.',
            'answers' => [
                'location' => 'Москва, студия',
                'goal' => 'Материалы для соцсетей и сайта бренда',
            ],
            'total_amount' => 45000,
            'prepayment_amount' => 22500,
            'paid_amount' => 0,
            'currency' => 'RUB',
        ]);

        Payment::create([
            'payable_type' => Booking::class,
            'payable_id' => $booking->id,
            'provider' => 'acquiring',
            'external_id' => Str::uuid()->toString(),
            'status' => PaymentStatus::Pending,
            'amount' => 22500,
            'currency' => 'RUB',
            'payload' => ['kind' => 'booking_prepayment'],
        ]);

        BookingStatusHistory::create([
            'booking_id' => $booking->id,
            'booking_status' => BookingStatus::AwaitingPayment,
            'payment_status' => PaymentStatus::Pending,
            'comment' => 'Заявка создана и ожидает оплаты.',
            'changed_by' => $client->id,
            'created_at' => now(),
        ]);

        $cart = Cart::create([
            'user_id' => $client->id,
        ]);

        CartItem::create([
            'cart_id' => $cart->id,
            'product_id' => $products->first()->id,
            'quantity' => 1,
            'unit_price' => $products->first()->price,
        ]);

        $order = ShopOrder::create([
            'user_id' => $client->id,
            'status' => ShopOrderStatus::Confirmed,
            'customer_name' => $client->name,
            'customer_phone' => $client->phone,
            'customer_email' => $client->email,
            'delivery_method' => 'courier',
            'payment_method' => 'card_online',
            'delivery_address' => 'Москва, Тверская, 1',
            'comment' => 'Связаться перед отправкой.',
            'total_amount' => 3900,
            'currency' => 'RUB',
        ]);

        ShopOrderItem::create([
            'shop_order_id' => $order->id,
            'product_id' => $products->first()->id,
            'product_title' => $products->first()->title,
            'quantity' => 1,
            'unit_price' => $products->first()->price,
            'line_total' => $products->first()->price,
        ]);

        collect([
            ['key' => 'site', 'value' => [
                'title' => 'ZAYNAP YAMAN',
                'subtitle' => 'Fashion photographer',
                'phone' => '+7 996 606 56 20',
                'email' => 'zaynapyam@gmail.com',
                'instagram' => '@zainapyaman',
            ]],
            ['key' => 'modules', 'value' => [
                'shop_enabled' => true,
                'bonus_enabled' => false,
                'likes_enabled' => false,
            ]],
        ])->each(fn (array $setting) => Setting::create($setting));
    }
}
