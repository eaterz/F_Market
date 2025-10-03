<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Hash;

class CategorySeeder extends Seeder
{
    public function run()
    {
        $categories = [
            ['name' => 'Football Boots'],
            ['name' => 'Football'],
            ['name' => 'Shin Pads'],
            ['name' => 'Base Layer'],
            ['name' => 'Football Wear']
        ];

        DB::table('categories')->insert($categories);
    }
}

class BrandSeeder extends Seeder
{
    public function run()
    {
        $brands = [
            ['name' => 'Nike'],
            ['name' => 'Adidas'],
            ['name' => 'Puma'],
            ['name' => 'Under Armour'],
            ['name' => 'New Balance'],
            ['name' => 'Umbro']
        ];

        DB::table('brands')->insert($brands);
    }
}

class ProductSeeder extends Seeder
{
    public function run()
    {
        $products = [
            // Football Boots (Category 1)
            [
                'name' => 'Nike Mercurial Vapor 14 Elite FG',
                'price' => 269.99,
                'image' => 'https://thumblr.uniid.it/product/217769/72ab1e0e942a.jpg?width=1920&format=webp&q=75',
                'description' => 'Professional-level football boots with lightweight design and superior traction.',
                'stock' => 50,
                'category_id' => 1,
                'brand_id' => 1
            ],
            [
                'name' => 'Adidas Predator Edge.1 FG',
                'price' => 249.99,
                'image' => 'https://thumblr.uniid.it/product/250596/beb9356a8862.jpg?width=1920&format=webp&q=75',
                'description' => 'High-performance football boots with advanced control technology.',
                'stock' => 45,
                'category_id' => 1,
                'brand_id' => 2
            ],
            [
                'name' => 'Puma Ultra Ultimate FG/AG',
                'price' => 219.99,
                'image' => 'https://thumblr.uniid.it/product/306855/88b2decba8c6.jpg?width=1920&format=webp&q=75',
                'description' => 'Ultra-lightweight football boots with exceptional speed and agility.',
                'stock' => 55,
                'category_id' => 1,
                'brand_id' => 3
            ],
            [
                'name' => 'Nike Air Zoom Mercurial Vapor 16 X Air Max 95 Pro FG',
                'price' => 219.99,
                'image' => 'https://thumblr.uniid.it/product/384245/395a9d1b7e13.jpg?width=384&format=webp&q=75',
                'description' => 'Designed for those who demand greatness from themselves, this is the most responsive Mercurial ever made with a 3/4-length Air Zoom unit incorporated into the sole to the exact specifications of championship athletes',
                'stock' => 55,
                'category_id' => 1,
                'brand_id' => 1
            ],

            // Football (Category 2)
            [
                'name' => 'Nike Premier League Official Match Ball',
                'price' => 89.99,
                'image' => 'https://www.prodirectsoccer.com/productimages/V3_1_Main/240366_Main_Thumb_Nike_Premier_League_Flight_Ball_White_Blue_1.jpg',
                'description' => 'Official Premier League match football with advanced aerodynamics.',
                'stock' => 100,
                'category_id' => 2,
                'brand_id' => 1
            ],
            [
                'name' => 'Adidas Champions League Official Match Ball',
                'price' => 129.99,
                'image' => 'https://www.prodirectsoccer.com/productimages/V3_1_Main/236186_Main_Thumb_adidas_UCL_Pro_Ball_White_Silver_Metallic_1.jpg',
                'description' => 'Official UEFA Champions League match football.',
                'stock' => 80,
                'category_id' => 2,
                'brand_id' => 2
            ],

            // Shin Pads (Category 3)
            [
                'name' => 'Nike Mercurial Lite Shin Guards',
                'price' => 29.99,
                'image' => 'https://www.prodirectsoccer.com/productimages/V3_1_Main/212458_Main_Thumb_Nike_Mercurial_Lite_Shin_Guards_Black_White_1.jpg',
                'description' => 'Lightweight and protective shin guards with comfortable fit.',
                'stock' => 150,
                'category_id' => 3,
                'brand_id' => 1
            ],
            [
                'name' => 'Adidas Ghosted Shin Guards',
                'price' => 34.99,
                'image' => 'https://www.prodirectsoccer.com/productimages/V3_1_Main/211884_Main_Thumb_adidas_Ghosted_Pro_Shin_Guards_Black_1.jpg',
                'description' => 'Advanced protection with ergonomic design for maximum comfort.',
                'stock' => 120,
                'category_id' => 3,
                'brand_id' => 2
            ],

            // Base Layer (Category 4)
            [
                'name' => 'Under Armour Compression Mock Top',
                'price' => 44.99,
                'image' => 'https://www.prodirectsoccer.com/productimages/V3_1_Main/207291_Main_Thumb_Under_Armour_ColdGear_Armour_Compression_Mock_Black_1.jpg',
                'description' => 'Thermal compression top for optimal performance in cold conditions.',
                'stock' => 90,
                'category_id' => 4,
                'brand_id' => 4
            ],
            [
                'name' => 'Nike Pro Warm Compression Top',
                'price' => 49.99,
                'image' => 'https://www.prodirectsoccer.com/productimages/V3_1_Main/220503_Main_Thumb_Nike_Pro_Warm_Top_Black_1.jpg',
                'description' => 'Thermal base layer with moisture-wicking technology.',
                'stock' => 85,
                'category_id' => 4,
                'brand_id' => 1
            ],

            // Football Wear (Category 5)
            [
                'name' => 'Nike Academy Tracksuit',
                'price' => 89.99,
                'image' => 'https://www.prodirectsoccer.com/productimages/V3_1_Main/240417_Main_Thumb_Nike_Academy_Dri_FIT_Tracksuit_Navy_1.jpg',
                'description' => 'Full tracksuit with moisture-wicking fabric for training and casual wear.',
                'stock' => 70,
                'category_id' => 5,
                'brand_id' => 1
            ],
            [
                'name' => 'Adidas Tiro Track Jacket',
                'price' => 64.99,
                'image' => 'https://www.prodirectsoccer.com/productimages/V3_1_Main/236987_Main_Thumb_adidas_Tiro_21_Track_Jacket_Black_White_1.jpg',
                'description' => 'Stylish and comfortable track jacket for pre and post-match wear.',
                'stock' => 65,
                'category_id' => 5,
                'brand_id' => 2
            ]
        ];

        DB::table('products')->insert($products);
    }
}

class DatabaseSeeder extends Seeder
{
    public function run()
    {
        $this->call([
            CategorySeeder::class,
            BrandSeeder::class,
            ProductSeeder::class
        ]);
        User::factory()->create(
            [
                'email' => 'user@gmail.com',
                'password' => Hash::make('user')
            ]
        );
        User::factory()->create(
            [
                'email' => 'admin@gmail.com',
                'password' => Hash::make('admin'),
                'role'=> 'admin'
            ]
        );
    }
}
