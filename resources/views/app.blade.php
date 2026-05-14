<!DOCTYPE html>
<html lang="{{ str_replace('_', '-', app()->getLocale()) }}" @class(['dark'=> ($appearance ?? 'system') == 'dark'])>

<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <meta name="title" content="Dewa Permana | Software Engineer">
    <meta name="description" content="Portfolio of Dewa Permana, a Software Engineer and Web Developer specializing in minimalist design, clean architecture, and scalable system logic.">
    <meta name="keywords" content="Software Engineer, Web Developer, Portfolio, Jember, Indonesia, Clean Architecture, UI/UX, Minimalist Design, React, Laravel, Node.js, System Logic, Scalable Systems, NextJs, Flutter">
    <meta name="author" content="Dewa Permana">
    <meta property="og:type" content="website">
    <meta property="og:url" content="{{ config('app.url') }}">
    <meta property="og:title" content="Dewa Permana | Software Engineer">
    <meta property="og:description" content="Explore the projects and technical expertise of Dewa Permana, focusing on efficient system development and modern UI/UX aesthetics.">
    <meta property="og:image" content="{{ asset('og-preview.png') }}">
    <meta property="twitter:card" content="summary_large_image">
    <meta property="twitter:url" content="{{ config('app.url') }}">
    <meta property="twitter:title" content="Dewa Permana | Software Engineer">
    <meta property="twitter:description" content="Software Engineer dedicated to building high-performance applications with minimalist user experiences.">
    <meta property="twitter:image" content="{{ asset('og-preview.png') }}">
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="canonical" href="{{ url()->current() }}">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Instrument+Sans:ital,wght@0,400..700;1,400..700&family=Nunito:ital,wght@0,200..1000;1,200..1000&display=swap" rel="stylesheet">
    {{-- Inline script to detect system dark mode preference and apply it immediately --}}
    <script>
        (function() {
            const appearance = '{{ $appearance ?? "system" }}';

            if (appearance === 'system') {
                const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;

                if (prefersDark) {
                    document.documentElement.classList.add('dark');
                }
            }
        })();
    </script>

    {{-- Inline style to set the HTML background color based on our theme in app.css --}}
    <style>
        html {
            background-color: oklch(1 0 0);
        }
        html.dark {
            background-color: oklch(0.145 0 0);
        }
    </style>
    <link rel="icon" href="/favicon.ico" sizes="any">
    <link rel="icon" href="/favicon.svg" type="image/svg+xml">
    <link rel="apple-touch-icon" href="/apple-touch-icon.png">
    @viteReactRefresh
    @vite(['resources/css/app.css', 'resources/js/app.tsx', "resources/js/pages/{$page['component']}.tsx"])
    <x-inertia::head>
        <title>{{ config('app.name', 'Laravel') }}</title>
    </x-inertia::head>
</head>

<body class="font-sans antialiased">
    <x-inertia::app />
</body>

</html>
