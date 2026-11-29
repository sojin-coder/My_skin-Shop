
<?php

// ========== CUSTOMER AUTH ROUTES ==========
$router->get('/customer/login', [CustomerAuthController::class, 'showLogin']);
$router->post('/customer/login', [CustomerAuthController::class, 'login']);

$router->get('/customer/register', [CustomerAuthController::class, 'showRegister']);
$router->post('/customer/register', [CustomerAuthController::class, 'register']);

$router->get('/customer/logout', [CustomerAuthController::class, 'logout']);
$router->get('/logout', [CustomerAuthController::class, 'logout']);


// ========== CUSTOMER DASHBOARD ROUTES ==========
$router->get('/', [WelcomeController::class, 'index']);

$router->get('/customer/orders', [WelcomeController::class, 'orders']);
$router->get('/customer/my-orders', [WelcomeController::class, 'orders']);

$router->get('/customer/order-detail', [WelcomeController::class, 'orderDetail']);


// ========== CUSTOMER PROFILE ROUTES ==========
$router->get('/customer/profile', [WelcomeController::class, 'profile']);
$router->post('/customer/profile/update', [WelcomeController::class, 'updateProfile']);
$router->post('/customer/profile/change-password', [WelcomeController::class, 'changePassword']);


// ========== CUSTOMER WISHLIST ROUTES ==========
$router->get('/customer/wishlist', [WelcomeController::class, 'wishlist']);
$router->post('/customer/wishlist/remove', [WelcomeController::class, 'removeFromWishlist']);


// ========== CUSTOMER FEEDBACK ROUTES ==========
$router->get('/customer/feedbacks', [WelcomeController::class, 'feedbacks']);
$router->post('/customer/feedbacks/store', [WelcomeController::class, 'storeFeedback']);
$router->post('/customer/feedbacks/delete', [WelcomeController::class, 'deleteFeedback']);


// ========== CUSTOMER SETTINGS ROUTES ==========
$router->get('/customer/settings', [WelcomeController::class, 'settings']);
$router->post('/customer/settings/update', [WelcomeController::class, 'updateSettings']);

// ========== delete photo ==========
$router->post('/customer/profile/remove-avatar', [WelcomeController::class, 'removeAvatar']);


