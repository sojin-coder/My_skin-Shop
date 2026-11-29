<?php
// resources/views/customer/sidebar.php

if (!function_exists('e')) {
    function e($value): string {
        return htmlspecialchars((string) $value, ENT_QUOTES, 'UTF-8');
    }
}

$active         = $active ?? '';
$sidebarName    = $sidebarName ?? ($_SESSION['customer_name'] ?? 'Nary');
$sidebarRole    = $sidebarRole ?? 'Customer';
$sidebarInitial = strtoupper(substr((string) $sidebarName, 0, 1)) ?: 'N';
$baseUrl        = defined('BASE_URL') ? rtrim(BASE_URL, '/') : '';

$rawAvatar = $sidebarAvatarUrl ?? ($_SESSION['customer_avatar'] ?? '');
if ($rawAvatar !== '' && !preg_match('#^https?://#i', (string) $rawAvatar)) {
    $cleanAvatar = ltrim((string) $rawAvatar, '/');
    if (strpos($cleanAvatar, 'uploads/avatars/') === 0) {
        $sidebarAvatarUrl = $baseUrl . '/' . $cleanAvatar;
    } else {
        $sidebarAvatarUrl = $baseUrl . '/uploads/avatars/' . rawurlencode(basename($cleanAvatar));
    }
} else {
    $sidebarAvatarUrl = (string) $rawAvatar;
}

$navItems = [
    [
        'key'   => 'dashboard',
        'label' => 'My Dashboard',
        'icon'  => 'fa-th-large',
        'url'   => $baseUrl . '/',
    ],
    [
        'key'   => 'profile',
        'label' => 'My Profile',
        'icon'  => 'fa-user',
        'url'   => $baseUrl . '/customer/profile',
    ],
    [
        'key'   => 'orders',
        'label' => 'My Orders',
        'icon'  => 'fa-box',
        'url'   => $baseUrl . '/customer/orders',
    ],
    [
        'key'   => 'wishlist',
        'label' => 'My Wishlist',
        'icon'  => 'fa-heart',
        'url'   => $baseUrl . '/customer/wishlist',
    ],
    [
        'key'   => 'feedbacks',
        'label' => 'My Feedback',
        'icon'  => 'fa-comment-dots',
        'url'   => $baseUrl . '/customer/feedbacks',
    ],
    [
        'key'   => 'settings',
        'label' => 'Settings',
        'icon'  => 'fa-cog',
        'url'   => $baseUrl . '/customer/settings',
    ],
];
?>
<style>
    *, *::before, *::after {
        box-sizing: border-box;
        margin: 0;
        padding: 0;
    }

    body {
        font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Oxygen, Ubuntu, Cantarell, sans-serif;
        background: #f5f3fa;
        color: #1e1e2f;
        min-height: 100vh;
    }

    a {
        text-decoration: none;
        color: inherit;
    }

    /* PURPLE SIDEBAR */
    .sidebar {
        position: fixed;
        top: 0;
        left: 0;
        width: 256px;
        height: 100vh;
        background: linear-gradient(180deg, #8200DC 0%, #6d00bd 100%);
        color: #fff;
        display: flex;
        flex-direction: column;
        justify-content: space-between;
        padding: 24px 16px;
        z-index: 50;
        transition: transform .25s ease;
    }

    .sidebar-user {
        display: flex;
        align-items: center;
        gap: 14px;
        padding: 4px 8px 20px;
        border-bottom: 1px solid rgba(255, 255, 255, .16);
    }

    .sidebar-user-avatar {
        width: 46px;
        height: 46px;
        border-radius: 14px;
        background: rgba(255, 255, 255, .2);
        color: #fff;
        font-size: 18px;
        font-weight: 700;
        display: flex;
        align-items: center;
        justify-content: center;
        overflow: hidden;
        flex-shrink: 0;
    }

    .sidebar-user-avatar img {
        width: 100%;
        height: 100%;
        object-fit: cover;
        object-position: top;
        display: block;
    }

    .sidebar-user-name {
        font-size: 16px;
        font-weight: 700;
        color: #fff;
        line-height: 1.25;
    }

    .sidebar-user-role {
        font-size: 13px;
        color: rgba(255, 255, 255, .8);
        margin-top: 2px;
    }

    .sidebar-nav {
        display: flex;
        flex-direction: column;
        gap: 7px;
        margin-top: 18px;
        flex: 1;
    }

    .sidebar-link {
        display: flex;
        align-items: center;
        gap: 13px;
        padding: 12px 16px;
        border-radius: 12px;
        font-size: 15px;
        font-weight: 500;
        color: rgba(255, 255, 255, .9);
        transition: .18s ease;
    }

    .sidebar-link i {
        width: 20px;
        text-align: center;
        font-size: 15px;
    }

    .sidebar-link:hover {
        background: rgba(255, 255, 255, .14);
        color: #fff;
    }

    .sidebar-link.active {
        background: rgba(255, 255, 255, .22);
        color: #fff;
        font-weight: 600;
        box-shadow: 0 4px 12px rgba(0, 0, 0, .12);
    }

    .sidebar-footer {
        display: flex;
        flex-direction: column;
        gap: 10px;
        padding-top: 16px;
        border-top: 1px solid rgba(255, 255, 255, .16);
    }

    .sidebar-view-site {
        display: flex;
        align-items: center;
        gap: 11px;
        padding: 10px 14px;
        border-radius: 10px;
        font-size: 14px;
        color: rgba(255, 255, 255, .88);
        transition: .18s ease;
    }

    .sidebar-view-site:hover {
        background: rgba(255, 255, 255, .12);
        color: #fff;
    }

    .sidebar-logout {
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 9px;
        padding: 12px 16px;
        border-radius: 11px;
        background: #fff;
        color: #7800cb;
        font-size: 14px;
        font-weight: 700;
        transition: .18s ease;
    }

    .sidebar-logout:hover {
        background: #f3e8ff;
    }

    /* MAIN CONTENT & TOP BAR */
    .main-content {
        margin-left: 256px;
        min-height: 100vh;
        display: flex;
        flex-direction: column;
    }

    .top-bar {
        height: 68px;
        background: #fff;
        border-bottom: 1px solid #ece8f5;
        padding: 0 28px;
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 16px;
        position: sticky;
        top: 0;
        z-index: 30;
    }

    .top-bar-left {
        display: flex;
        align-items: center;
        gap: 12px;
    }

    .sidebar-toggle {
        display: none;
        width: 36px;
        height: 36px;
        border-radius: 9px;
        border: 1px solid #e2e8f0;
        background: #fff;
        color: #1e1e2f;
        font-size: 15px;
        cursor: pointer;
        align-items: center;
        justify-content: center;
    }

    .page-title {
        font-size: 20px;
        font-weight: 700;
        color: #1e1e2f;
    }

    .page-title span {
        font-size: 14px;
        font-weight: 400;
        color: #7b8499;
        margin-left: 4px;
    }

    .user-profile {
        display: flex;
        align-items: center;
        gap: 10px;
    }

    .avatar {
        width: 36px;
        height: 36px;
        border-radius: 50%;
        background: #8200DC;
        color: #fff;
        font-size: 14px;
        font-weight: 700;
        display: flex;
        align-items: center;
        justify-content: center;
        overflow: hidden;
        flex-shrink: 0;
    }

    .avatar img {
        width: 100%;
        height: 100%;
        object-fit: cover;
        object-position: top;
        display: block;
    }

    .user-name {
        font-size: 14px;
        font-weight: 600;
        color: #1e1e2f;
    }

    .content-area {
        padding: 24px 28px 40px;
        flex: 1;
    }

    .sidebar-backdrop {
        display: none;
        position: fixed;
        inset: 0;
        background: rgba(15, 23, 42, .35);
        z-index: 40;
    }

    @media (max-width: 900px) {
        .sidebar {
            transform: translateX(-100%);
        }

        .sidebar.open {
            transform: translateX(0);
        }

        .sidebar-backdrop.open {
            display: block;
        }

        .main-content {
            margin-left: 0;
        }

        .top-bar {
            padding: 0 16px;
        }

        .sidebar-toggle {
            display: inline-flex;
        }

        .content-area {
            padding: 18px 16px 32px;
        }
    }
</style>

<div class="sidebar-backdrop" id="sidebarBackdrop"></div>

<aside class="sidebar" id="customerSidebar" aria-label="Customer Navigation">
    <div>
        <div class="sidebar-user">
            <div class="sidebar-user-avatar">
                <?php if ($sidebarAvatarUrl !== ''): ?>
                    <img src="<?= e($sidebarAvatarUrl) ?>" alt="<?= e($sidebarName) ?>">
                <?php else: ?>
                    <?= e($sidebarInitial) ?>
                <?php endif; ?>
            </div>
            <div>
                <div class="sidebar-user-name"><?= e($sidebarName) ?></div>
                <div class="sidebar-user-role"><?= e($sidebarRole) ?></div>
            </div>
        </div>

        <nav class="sidebar-nav">
            <?php foreach ($navItems as $item): ?>
                <?php $isActive = ($active === $item['key']); ?>
                <a href="<?= e($item['url']) ?>"
                   class="sidebar-link <?= $isActive ? 'active' : '' ?>">
                    <i class="fas <?= e($item['icon']) ?>"></i>
                    <span><?= e($item['label']) ?></span>
                </a>
            <?php endforeach; ?>
        </nav>
    </div>

    <div class="sidebar-footer">
        <a href="<?= e($baseUrl ?: '/') ?>" class="sidebar-view-site">
            <i class="fas fa-external-link-alt"></i>
            <span>View website</span>
        </a>
        <a href="<?= e($baseUrl . '/logout') ?>" class="sidebar-logout">
            <i class="fas fa-sign-out-alt"></i>
            <span>Logout</span>
        </a>
    </div>
</aside>

<script>
    (function () {
        var sidebar = document.getElementById('customerSidebar');
        var backdrop = document.getElementById('sidebarBackdrop');
        var toggleBtn = document.getElementById('sidebarToggle');

        function setOpen(open) {
            if (!sidebar || !backdrop) return;
            sidebar.classList.toggle('open', open);
            backdrop.classList.toggle('open', open);
        }

        if (toggleBtn) {
            toggleBtn.addEventListener('click', function () {
                setOpen(!sidebar.classList.contains('open'));
            });
        }

        if (backdrop) {
            backdrop.addEventListener('click', function () {
                setOpen(false);
            });
        }
    })();
</script>


