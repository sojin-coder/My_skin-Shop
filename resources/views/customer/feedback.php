<?php
// resources/views/customer/feedback.php

if (!function_exists('e')) {
    function e($value): string {
        return htmlspecialchars((string) $value, ENT_QUOTES, 'UTF-8');
    }
}

$name      = $_SESSION['customer_name'] ?? 'Customer';
$initial   = strtoupper(substr((string) $name, 0, 1)) ?: 'C';
$feedbacks = $feedbacks ?? [];
$baseUrl   = defined('BASE_URL') ? rtrim((string) BASE_URL, '/') : '';

$rawAvatar = $avatarUrl ?? ($_SESSION['customer_avatar'] ?? '');
$topAvatarUrl = '';
if ($rawAvatar !== '') {
    if (preg_match('#^https?://#i', (string) $rawAvatar)) {
        $topAvatarUrl = (string) $rawAvatar;
    } else {
        $cleanAvatar = ltrim((string) $rawAvatar, '/');
        $topAvatarUrl = (strpos($cleanAvatar, 'uploads/avatars/') === 0)
            ? $baseUrl . '/' . $cleanAvatar
            : $baseUrl . '/uploads/avatars/' . rawurlencode(basename($cleanAvatar));
    }
}

$total    = count($feedbacks);
$sum      = 0;
$pending  = 0;
$resolved = 0;

foreach ($feedbacks as $f) {
    $sum += (int) ($f['rating'] ?? 0);
    $st = $f['status'] ?? 'pending';

    if ($st === 'pending') $pending++;
    if ($st === 'resolved') $resolved++;
}

$avg = $total ? round($sum / $total, 1) : 0;

$statusInfo = [
    'pending'  => ['Waiting for reply', 'fa-clock'],
    'reviewed' => ['Reviewed by our team', 'fa-eye'],
    'resolved' => ['Resolved', 'fa-circle-check'],
];
?>
<!DOCTYPE html>
<html lang="en">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>My Feedback · Customer</title>

    <link rel="stylesheet"
          href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0-beta3/css/all.min.css">

    <style>
        /* Base, sidebar and top bar come from customer/sidebar.php */

        .inner { max-width: 1100px; margin: 0 auto; display: flex; flex-direction: column; gap: 22px; }

        .intro h2 { font-size: 22px; color: #1e1e2f; }

        .intro p { font-size: 14px; color: #7b8499; margin-top: 4px; }

        /* FEEDBACK FORM */
        .feedback-form { background: #fff; border: 1px solid #f0f2f9; border-radius: 18px; padding: 28px; box-shadow: 0 4px 12px rgba(0,0,0,.04); display: flex; flex-direction: column; gap: 20px; }

        .form-heading { display: flex; align-items: flex-start; gap: 14px; }

        .form-heading-icon { width: 48px; height: 48px; border-radius: 14px; background: #f1e3fc; color: #8200DC; display: grid; place-items: center; font-size: 20px; flex-shrink: 0; }

        .form-heading h3 { color: #1e1e2f; font-size: 20px; margin-bottom: 6px; }

        .form-heading p { color: #7b8499; font-size: 14px; line-height: 1.6; }

        .feedback-form form { display: flex; flex-direction: column; gap: 20px; }

        .form-group { display: flex; flex-direction: column; gap: 8px; }

        .form-group label { font-size: 14px; font-weight: 600; color: #3d4a5e; }

        .required { color: #dc2626; }

        .form-group input[type="text"],
        .form-group textarea,
        .form-group select { width: 100%; padding: 13px 15px; border: 1px solid #e2e8f0; border-radius: 10px; font-size: 14px; color: #1e1e2f; background: #fff; outline: none; transition: .2s; }

        .form-group input:focus,
        .form-group textarea:focus,
        .form-group select:focus { border-color: #8200DC; box-shadow: 0 0 0 3px rgba(130,0,220,.1); }

        .form-group textarea { min-height: 160px; resize: vertical; line-height: 1.6; }

        .form-group textarea::placeholder,
        .form-group input::placeholder { color: #94a3b8; }

        /* RATING: inputs are in DOM order 5 -> 1; row-reverse shows them 1 -> 5 */
        .rating-input { display: flex; flex-direction: row-reverse; justify-content: flex-end; gap: 8px; align-items: center; }

        .rating-input input { display: none; }

        .rating-input label { font-size: 30px; color: #d4d9e3; cursor: pointer; transition: .2s; }

        .rating-input label:hover,
        .rating-input label:hover ~ label,
        .rating-input input:checked ~ label { color: #f59e0b; }

        .btn-submit-feedback { background: #8200DC; color: #fff; border: none; padding: 13px 22px; border-radius: 10px; font-size: 14px; font-weight: 600; cursor: pointer; display: inline-flex; align-items: center; justify-content: center; gap: 10px; transition: .2s; width: fit-content; }

        .btn-submit-feedback:hover { background: #6c00b8; transform: translateY(-1px); }

        /* STATISTICS */
        .stats { display: grid; grid-template-columns: repeat(3,1fr); gap: 16px; }

        .stat { background: #fff; border: 1px solid #f0f2f9; border-radius: 16px; padding: 18px 20px; display: flex; align-items: center; gap: 16px; box-shadow: 0 4px 12px rgba(0,0,0,.04); }

        .stat .ic { width: 46px; height: 46px; border-radius: 14px; background: #f1e3fc; color: #8200DC; display: grid; place-items: center; font-size: 19px; flex-shrink: 0; }

        .stat b { display: block; font-size: 24px; color: #1e1e2f; line-height: 1.1; }

        .stat small { font-size: 13px; color: #7b8499; }

        /* FILTERS */
        .filters { display: flex; gap: 8px; flex-wrap: wrap; }

        .filters button { padding: 8px 18px; border-radius: 99px; border: 2px solid #e2e8f0; background: #fff; color: #3d4a5e; font-size: 14px; font-weight: 600; cursor: pointer; transition: .2s; }

        .filters button:hover { border-color: #8200DC; }

        .filters button.on { background: #8200DC; border-color: #8200DC; color: #fff; }

        /* FEEDBACK CARDS */
        .cards { display: grid; grid-template-columns: repeat(2,1fr); gap: 20px; }

        .fb { background: #fff; border: 1px solid #f0f2f9; border-radius: 16px; padding: 24px; box-shadow: 0 4px 12px rgba(0,0,0,.04); display: flex; flex-direction: column; gap: 14px; }

        .fb-top { display: flex; gap: 14px; align-items: flex-start; }

        .fb-ic { width: 44px; height: 44px; border-radius: 14px; background: #f1e3fc; color: #8200DC; display: grid; place-items: center; font-size: 18px; flex-shrink: 0; }

        .fb-top h3 { font-size: 16px; color: #1e1e2f; line-height: 1.3; }

        .fb-top small { font-size: 13px; color: #7b8499; }

        .rate { display: flex; align-items: center; gap: 8px; }

        .stars { color: #f59e0b; font-size: 14px; letter-spacing: 1px; }

        .rate span { font-size: 13px; font-weight: 600; color: #3d4a5e; }

        .msg { font-size: 14px; color: #3d4a5e; line-height: 1.6; display: -webkit-box; -webkit-line-clamp: 4; -webkit-box-orient: vertical; overflow: hidden; word-break: break-word; }

        .msg.none { color: #94a3b8; font-style: italic; }

        .fb-foot { margin-top: auto; padding-top: 14px; border-top: 1px solid #f4f6fb; display: flex; justify-content: space-between; align-items: center; gap: 10px; flex-wrap: wrap; }

        .fb-meta { display: flex; align-items: center; gap: 12px; flex-wrap: wrap; }

        .date { font-size: 13px; color: #7b8499; }

        .badge { padding: 5px 12px; border-radius: 50px; font-size: 12px; font-weight: 600; display: inline-flex; align-items: center; gap: 6px; }

        .badge-pending { background: #fef3c7; color: #b45309; }
        .badge-reviewed { background: #dbeafe; color: #2563eb; }
        .badge-resolved { background: #d1fae5; color: #0f8a62; }

        .btn-remove { padding: 7px 14px; background: #fee2e2; color: #dc2626; border-radius: 8px; font-size: 12px; font-weight: 600; border: none; cursor: pointer; transition: .2s; display: inline-flex; align-items: center; gap: 6px; }

        .btn-remove:hover { background: #fecaca; }

        /* EMPTY STATE */
        .empty { background: #fff; border: 2px dashed #e4d3f6; border-radius: 16px; padding: 56px 24px; text-align: center; color: #7b8499; }

        .empty .big { width: 72px; height: 72px; border-radius: 50%; background: #f1e3fc; color: #8200DC; display: grid; place-items: center; font-size: 30px; margin: 0 auto 16px; }

        .empty h3 { color: #1e1e2f; font-size: 18px; margin-bottom: 6px; }

        .empty p { font-size: 14px; max-width: 420px; margin: 0 auto; line-height: 1.6; }

        #noMatch { display: none; }

        /* ALERT */
        .alert { position: fixed; top: 96px; right: 32px; z-index: 100; max-width: 380px; padding: 14px 18px; border-radius: 12px; font-size: 14px; font-weight: 600; box-shadow: 0 10px 30px rgba(30,30,47,.18); animation: alertIn .3s ease; transition: opacity .4s, transform .4s; cursor: pointer; }

        .alert.hide { opacity: 0; transform: translateY(-10px); }

        .alert-success { background: #d1fae5; color: #0f8a62; border: 1px solid #a7ecd0; }

        .alert-error { background: #fee2e2; color: #dc2626; border: 1px solid #fbc2c2; }

        @keyframes alertIn {
            from { opacity: 0; transform: translateY(-12px); }
            to { opacity: 1; transform: translateY(0); }
        }

        @media (prefers-reduced-motion: reduce) {
            .alert { animation: none; transition: none; }
        }

        /* RESPONSIVE */
        @media (max-width: 980px) {
            .cards { grid-template-columns: 1fr; }
        }

        @media (max-width: 860px) {
            .stats { grid-template-columns: 1fr; }
        }

        @media (max-width: 600px) {
            .feedback-form { padding: 20px; }
            .page-title { font-size: 18px; }
            .page-title span { font-size: 12px; }
            .fb { padding: 18px; }
        }
    </style>
</head>

<body>

    <!-- SIDEBAR (shared file: resources/views/customer/sidebar.php) -->
    <?php
    $active = 'feedbacks';
    require_once __DIR__ . '/sidebar.php';
    ?>

    <!-- MAIN CONTENT -->
    <main class="main-content">

        <div class="top-bar">
            <div class="top-bar-left">
                <button type="button" class="sidebar-toggle" id="sidebarToggle" aria-label="Toggle menu">
                    <i class="fas fa-bars"></i>
                </button>
                <div class="page-title">
                    Reviews &amp; Feedback
                    <span>/ My Feedback</span>
                </div>
            </div>

            <div class="user-profile">
                <div class="avatar">
                    <?php if ($topAvatarUrl !== ''): ?>
                        <img src="<?= e($topAvatarUrl) ?>" alt="<?= e($name) ?>">
                    <?php else: ?>
                        <?= e($initial) ?>
                    <?php endif; ?>
                </div>
                <div class="user-name"><?= e($name) ?></div>
            </div>
        </div>

        <div class="content-area">

            <?php if (!empty($_SESSION['success'])): ?>
                <div class="alert alert-success" role="status">
                    <i class="fas fa-check-circle"></i>
                    <?= e($_SESSION['success']) ?>
                </div>
                <?php unset($_SESSION['success']); ?>
            <?php endif; ?>

            <?php if (!empty($_SESSION['error'])): ?>
                <div class="alert alert-error" role="alert">
                    <i class="fas fa-exclamation-circle"></i>
                    <?= e($_SESSION['error']) ?>
                </div>
                <?php unset($_SESSION['error']); ?>
            <?php endif; ?>

            <div class="inner">

                <div class="intro">
                    <h2>How did your skincare products work for you?</h2>
                    <p>Here are all the reviews and messages you've sent us, and what happened with each one.</p>
                </div>

                <!-- FEEDBACK FORM -->
                <div class="feedback-form">

                    <div class="form-heading">
                        <div class="form-heading-icon"><i class="fas fa-comment-dots"></i></div>
                        <div>
                            <h3>Write Your Feedback</h3>
                            <p>We would love to hear about your experience with our skincare products.</p>
                        </div>
                    </div>

                    <form action="<?= e($baseUrl) ?>/customer/feedbacks/store" method="POST">

                        <div class="form-group">
                            <label for="subject">Subject <span class="required">*</span></label>
                            <input type="text" id="subject" name="subject"
                                   placeholder="Enter feedback subject..." maxlength="255" required>
                        </div>

                        <div class="form-group">
                            <label for="product_name">Product Name</label>
                            <input type="text" id="product_name" name="product_name"
                                   list="product-list"
                                   placeholder="Enter product name (optional)" maxlength="255"
                                   autocomplete="off">

                            <datalist id="product-list">
                                <?php foreach (($products ?? []) as $p): ?>
                                    <option value="<?= e($p['name']) ?>"></option>
                                <?php endforeach; ?>
                            </datalist>
                        </div>

                        <div class="form-group">
                            <label>
                                Rate Your Experience
                                <span class="required">*</span>
                            </label>

                            <div class="rating-input">
                                <input type="radio" name="rating" id="star5" value="5" required>
                                <label for="star5" title="5 stars"><i class="fas fa-star"></i></label>

                                <input type="radio" name="rating" id="star4" value="4">
                                <label for="star4" title="4 stars"><i class="fas fa-star"></i></label>

                                <input type="radio" name="rating" id="star3" value="3">
                                <label for="star3" title="3 stars"><i class="fas fa-star"></i></label>

                                <input type="radio" name="rating" id="star2" value="2">
                                <label for="star2" title="2 stars"><i class="fas fa-star"></i></label>

                                <input type="radio" name="rating" id="star1" value="1">
                                <label for="star1" title="1 star"><i class="fas fa-star"></i></label>
                            </div>
                        </div>

                        <div class="form-group">
                            <label for="message">
                                Your Message
                                <span class="required">*</span>
                            </label>

                            <textarea id="message" name="message"
                                      placeholder="Write your feedback here... Tell us about your experience with the product."
                                      required minlength="5"></textarea>
                        </div>

                        <button type="submit" class="btn-submit-feedback">
                            <i class="fas fa-paper-plane"></i>
                            Submit Feedback
                        </button>

                    </form>

                </div>

                <!-- FEEDBACK HISTORY -->
                <?php if (empty($feedbacks)): ?>

                    <div class="empty">
                        <div class="big"><i class="fas fa-comment-dots"></i></div>
                        <h3>No feedback yet</h3>
                        <p>When you review a product or send us a message, it will show up here so you can follow our reply.</p>
                    </div>

                <?php else: ?>

                    <div class="stats">

                        <div class="stat">
                            <div class="ic"><i class="fas fa-comments"></i></div>
                            <div>
                                <b><?= $total ?></b>
                                <small>Feedback sent</small>
                            </div>
                        </div>

                        <div class="stat">
                            <div class="ic"><i class="fas fa-star"></i></div>
                            <div>
                                <b><?= $avg ?> / 5</b>
                                <small>Your average rating</small>
                            </div>
                        </div>

                        <div class="stat">
                            <div class="ic"><i class="fas fa-circle-check"></i></div>
                            <div>
                                <b><?= $resolved ?></b>
                                <small>Resolved<?= $pending ? ' · ' . $pending . ' waiting' : '' ?></small>
                            </div>
                        </div>

                    </div>

                    <div class="filters" role="group" aria-label="Filter feedback">
                        <button type="button" class="on" data-filter="all">All</button>
                        <button type="button" data-filter="pending">Waiting for reply</button>
                        <button type="button" data-filter="reviewed">Reviewed</button>
                        <button type="button" data-filter="resolved">Resolved</button>
                    </div>

                    <div class="cards" id="cards">

                        <?php foreach ($feedbacks as $fb):
                            $status = $fb['status'] ?? 'pending';
                            if (!isset($statusInfo[$status])) {
                                $status = 'pending';
                            }
                            [$statusText, $statusIcon] = $statusInfo[$status];

                            $rating      = max(0, min(5, (int) ($fb['rating'] ?? 0)));
                            $message     = trim((string) ($fb['message'] ?? ''));
                            $subject     = trim((string) ($fb['subject'] ?? ''));
                            $productName = trim((string) ($fb['product_name'] ?? ''));
                            $createdAt   = !empty($fb['created_at']) ? date('M d, Y', strtotime((string) $fb['created_at'])) : '';
                            $fbId        = (int) ($fb['id'] ?? 0);
                        ?>

                            <article class="fb" data-status="<?= e($status) ?>">

                                <div class="fb-top">

                                    <div class="fb-ic"><i class="fas fa-spa"></i></div>

                                    <div>
                                        <h3><?= e($productName !== '' ? $productName : 'General Feedback') ?></h3>

                                        <?php if ($subject !== ''): ?>
                                            <small><?= e($subject) ?></small>
                                        <?php endif; ?>
                                    </div>

                                </div>

                                <div class="rate" aria-label="Rated <?= $rating ?> out of 5">
                                    <div class="stars">
                                        <?php for ($i = 1; $i <= 5; $i++): ?>
                                            <i class="<?= $i <= $rating ? 'fas' : 'far' ?> fa-star"></i>
                                        <?php endfor; ?>
                                    </div>
                                    <span><?= $rating ?> / 5</span>
                                </div>

                                <?php if ($message !== ''): ?>
                                    <p class="msg"><?= e($message) ?></p>
                                <?php else: ?>
                                    <p class="msg none">No message provided.</p>
                                <?php endif; ?>

                                <div class="fb-foot">
                                    <div class="fb-meta">
                                        <?php if ($createdAt !== ''): ?>
                                            <span class="date"><?= e($createdAt) ?></span>
                                        <?php endif; ?>

                                        <span class="badge badge-<?= e($status) ?>">
                                            <i class="fas <?= e($statusIcon) ?>"></i>
                                            <?= e($statusText) ?>
                                        </span>
                                    </div>

                                    <?php if ($fbId > 0): ?>
                                        <form action="<?= e($baseUrl) ?>/customer/feedbacks/delete"
                                              method="POST"
                                              onsubmit="return confirm('Delete this feedback?');">
                                            <input type="hidden" name="feedback_id" value="<?= $fbId ?>">
                                            <button type="submit" class="btn-remove">
                                                <i class="fas fa-trash"></i> Remove
                                            </button>
                                        </form>
                                    <?php endif; ?>
                                </div>

                            </article>

                        <?php endforeach; ?>

                    </div>

                    <div class="empty" id="noMatch">
                        <div class="big"><i class="fas fa-filter"></i></div>
                        <h3>No matching feedback</h3>
                        <p>No feedback items match the selected filter.</p>
                    </div>

                <?php endif; ?>

            </div>

        </div>

    </main>

    <script>
        // Alert messages
        document.querySelectorAll('.alert').forEach(function(el) {
            var t = setTimeout(close, 4000);
            el.addEventListener('click', close);

            function close() {
                clearTimeout(t);
                el.classList.add('hide');
                setTimeout(function() { el.remove(); }, 400);
            }
        });

        // Status filter buttons
        var filterButtons = document.querySelectorAll('.filters button');
        var fbCards = document.querySelectorAll('#cards .fb');
        var noMatch = document.getElementById('noMatch');

        filterButtons.forEach(function(btn) {
            btn.addEventListener('click', function() {
                var filter = btn.getAttribute('data-filter');

                filterButtons.forEach(function(b) { b.classList.remove('on'); });
                btn.classList.add('on');

                var visibleCount = 0;
                fbCards.forEach(function(card) {
                    var match = (filter === 'all' || card.getAttribute('data-status') === filter);
                    card.style.display = match ? '' : 'none';
                    if (match) visibleCount++;
                });

                if (noMatch) {
                    noMatch.style.display = (visibleCount === 0 && fbCards.length > 0) ? 'block' : 'none';
                }
            });
        });
    </script>

</body>
</html>

