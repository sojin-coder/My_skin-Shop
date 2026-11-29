<?php
function e($value): string
{
    return htmlspecialchars((string) $value, ENT_QUOTES, 'UTF-8');
}

$name    = $_SESSION['customer_name'] ?? 'Customer';
$initial = strtoupper(substr($name, 0, 1));
?>
<!DOCTYPE html>
<html lang="en">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>My Wishlist · Customer</title>
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0-beta3/css/all.min.css">
    <style>
        /* Base, sidebar and top bar come from customer/sidebar.php */

        .table-wrapper { background: #fff; border-radius: 16px; padding: 24px; box-shadow: 0 4px 12px rgba(0,0,0,.03); border: 1px solid #f0f2f9; }

        .table-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 20px; }

        .table-header h3 { font-size: 18px; color: #1e1e2f; display: flex; align-items: center; gap: 8px; }

        table { width: 100%; border-collapse: collapse; text-align: left; font-size: 14px; }

        th { background: #f9faff; color: #7b8499; padding: 14px 16px; border-bottom: 2px solid #eef1f7; font-weight: 600; font-size: 12px; text-transform: uppercase; letter-spacing: .5px; }

        td { padding: 14px 16px; border-bottom: 1px solid #f4f6fb; color: #2d3648; vertical-align: middle; }

        tr:last-child td { border-bottom: none; }

        tr:hover td { background: #fafbff; }

        .btn-view { padding: 6px 12px; background: #f1f5f9; color: #3d4a5e; border-radius: 8px; font-size: 12px; font-weight: 600; transition: .2s; display: inline-flex; align-items: center; gap: 4px; }

        .btn-view:hover { background: #e2e8f0; }

        .btn-remove { padding: 6px 12px; background: #fee2e2; color: #ef4444; border-radius: 8px; font-size: 12px; font-weight: 600; border: none; cursor: pointer; transition: .2s; display: inline-flex; align-items: center; gap: 4px; }

        .btn-remove:hover { background: #fecaca; }

        .product-img { width: 50px; height: 50px; border-radius: 8px; object-fit: cover; border: 1px solid #e2e8f0; }
    </style>
</head>

<body>

    <!-- SIDEBAR (shared file: resources/views/customer/sidebar.php) -->
    <?php $active = 'wishlist'; require __DIR__ . '/sidebar.php'; ?>

    <!-- MAIN CONTENT -->
    <main class="main-content">

        <div class="top-bar">
            <div class="page-title">My Wishlist <span>/ My Wishlist</span></div>

            <div class="user-profile">
                <div class="avatar"><?= e($initial) ?></div>
                <div class="user-name"><?= e($name) ?></div>
            </div>
        </div>

        <div class="content-area">
            <div class="table-wrapper">
                <div class="table-header">
                    <h3><i class="fas fa-heart" style="color:#8200DC;"></i> Wishlist Items</h3>
                </div>

                <div style="overflow-x:auto;">
                    <table>
                        <thead>
                            <tr>
                                <th>Product</th>
                                <th>Price</th>
                                <th>Status</th>
                                <th>Added On</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            <?php if (empty($wishlistItems)): ?>
                                <tr>
                                    <td colspan="5" style="text-align:center;padding:40px;color:#94a3b8;">
                                        <i class="fas fa-heart-broken"
                                           style="font-size:32px;margin-bottom:12px;display:block;color:#cbd5e1;"></i>
                                        Your wishlist is empty. Start adding your favorite products!
                                    </td>
                                </tr>
                            <?php else: ?>
                                <?php foreach ($wishlistItems as $item): ?>
                                    <tr>
                                        <td>
                                            <div style="display:flex;align-items:center;gap:12px;">
                                                <?php if (!empty($item['product_image'])): ?>
                                                    <img src="<?= BASE_URL ?>/uploads/<?= e($item['product_image']) ?>"
                                                         alt="Product" class="product-img">
                                                <?php else: ?>
                                                    <div class="product-img"
                                                         style="background:#f1f5f9;display:flex;align-items:center;justify-content:center;color:#94a3b8;">
                                                        <i class="fas fa-image"></i>
                                                    </div>
                                                <?php endif; ?>
                                                <span style="font-weight:600;"><?= e($item['product_name'] ?? 'Unknown Product') ?></span>
                                            </div>
                                        </td>
                                        <td style="font-weight:600;">$<?= number_format((float) ($item['price'] ?? 0), 2) ?></td>
                                        <td>
                                            <?php if (($item['stock'] ?? 0) > 0): ?>
                                                <span style="color:#10b981;font-weight:600;font-size:12px;">
                                                    <i class="fas fa-check-circle"></i> In Stock
                                                </span>
                                            <?php else: ?>
                                                <span style="color:#ef4444;font-weight:600;font-size:12px;">
                                                    <i class="fas fa-times-circle"></i> Out of Stock
                                                </span>
                                            <?php endif; ?>
                                        </td>
                                        <td style="color:#64748b;font-size:13px;"><?= date('M d, Y', strtotime($item['created_at'])) ?></td>
                                        <td style="white-space:nowrap;">
                                            <a href="<?= BASE_URL ?>/products/show?id=<?= (int) $item['product_id'] ?>"
                                               class="btn-view">
                                                <i class="fas fa-eye"></i> View
                                            </a>

                                            <form action="<?= BASE_URL ?>/customer/wishlist/remove" method="POST"
                                                  style="display:inline-block;margin-left:4px;">
                                                <input type="hidden" name="wishlist_item_id" value="<?= (int) $item['id'] ?>">
                                                <button type="submit" class="btn-remove"
                                                        onclick="return confirm('Remove this item from your wishlist?');">
                                                    <i class="fas fa-trash"></i> Remove
                                                </button>
                                            </form>
                                        </td>
                                    </tr>
                                <?php endforeach; ?>
                            <?php endif; ?>
                        </tbody>
                    </table>
                </div>
            </div>
        </div>

    </main>

</body>

</html>


