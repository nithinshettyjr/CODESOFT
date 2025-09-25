<?php
// This file is needed for 000webhost to properly serve a React application
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS");
header("Access-Control-Allow-Headers: Origin, X-Requested-With, Content-Type, Accept, Authorization");

// If request is for a file that exists, serve that file
$requestUri = $_SERVER['REQUEST_URI'];
$filePath = __DIR__ . $requestUri;

if (file_exists($filePath) && !is_dir($filePath)) {
    // Determine the correct MIME type
    $mimeTypes = [
        'js' => 'application/javascript',
        'css' => 'text/css',
        'json' => 'application/json',
        'png' => 'image/png',
        'jpg' => 'image/jpeg',
        'jpeg' => 'image/jpeg',
        'svg' => 'image/svg+xml',
        'ico' => 'image/x-icon',
    ];
    
    $extension = pathinfo($filePath, PATHINFO_EXTENSION);
    
    if (array_key_exists($extension, $mimeTypes)) {
        header("Content-Type: {$mimeTypes[$extension]}");
    }
    
    readfile($filePath);
    exit;
}

// Otherwise serve the index.html for React's client-side routing
readfile(__DIR__ . '/index.html');
?>