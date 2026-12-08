<?php

namespace Database\Seeders;

use App\Models\Service;
use Illuminate\Database\Seeder;
use Illuminate\Support\Str;

class ServiceSeeder extends Seeder
{
    public function run(): void
    {
        $services = [
            [
                'title' => 'Residential Construction',
                'short_description' => 'Quality homes built to the highest standards.',
                'description' => 'We design and construct modern residential homes with quality workmanship and durable materials.',
                'featured' => true,
            ],
            [
                'title' => 'Commercial Construction',
                'short_description' => 'Construction of offices, warehouses and commercial buildings.',
                'description' => 'Professional construction services for businesses, institutions and commercial developments.',
                'featured' => true,
            ],
            [
                'title' => 'Plumbing Installation',
                'short_description' => 'Complete plumbing systems for homes and businesses.',
                'description' => 'Water supply, drainage systems, piping installation and plumbing maintenance.',
                'featured' => true,
            ],
            [
                'title' => 'Building Renovation',
                'short_description' => 'Transforming old buildings into modern spaces.',
                'description' => 'Interior and exterior renovation, repairs and structural improvements.',
                'featured' => false,
            ],
            [
                'title' => 'Water Tank Installation',
                'short_description' => 'Professional installation of water storage systems.',
                'description' => 'Supply and installation of overhead and underground water tanks.',
                'featured' => false,
            ],
            [
                'title' => 'Civil Engineering',
                'short_description' => 'Roads, drainage and civil infrastructure.',
                'description' => 'Civil engineering works including foundations, drainage systems and site preparation.',
                'featured' => false,
            ],
            [
                'title' => 'Water Supply & Drainage',
                'short_description' => 'Reliable water supply and drainage solutions.',
                'description' => 'Installation and maintenance of water supply networks, drainage systems and related infrastructure.',
                'featured' => false,
            ],
            [
                'title' => 'Bathroom & Kitchen Plumbing',
                'short_description' => 'Professional plumbing for bathrooms and kitchens.',
                'description' => 'Installation, repair and maintenance of bathroom and kitchen plumbing systems, fixtures and piping.',
                'featured' => false,
            ],
            [
                'title' => 'Borehole & Water Systems',
                'short_description' => 'Borehole and water storage solutions.',
                'description' => 'Professional borehole-related installations, water storage systems and associated plumbing works.',
                'featured' => false,
            ],
            [
                'title' => 'Mechanical & Engineering Services',
                'short_description' => 'Professional mechanical and engineering solutions.',
                'description' => 'Engineering support, mechanical installations, maintenance and technical solutions for construction projects.',
                'featured' => false,
            ],
            [
                'title' => 'General Building Consultancy',
                'short_description' => 'Professional guidance for your construction project.',
                'description' => 'Construction planning, technical guidance, project consultation and general building consultancy services.',
                'featured' => false,
            ],
        ];

        foreach ($services as $index => $service) {
            $slug = Str::slug($service['title']);

            Service::updateOrCreate(
                ['slug' => $slug],
                [
                    'title' => $service['title'],
                    'slug' => $slug,
                    'icon' => null,
                    'image' => null,
                    'short_description' => $service['short_description'],
                    'description' => $service['description'],
                    'display_order' => $index + 1,
                    'featured' => $service['featured'],
                    'is_active' => true,
                ]
            );
        }
    }
}
