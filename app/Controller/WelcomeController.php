<?php

class WelcomeController extends Controller
{
    // ========== HELPER: CHECK CUSTOMER LOGIN ==========
    private function checkCustomer()
    {
        if (empty($_SESSION['customer_id'])) {
            header('Location: ' . BASE_URL . '/customer/login');
            exit;
        }
    }

    // ========== HELPER: GET SETTINGS ==========
    private function getSettingsByKey()
    {
        $settingModel = new Setting();
        $settings = $settingModel->all();

        $settingsByKey = [];

        foreach ($settings as $item) {
            $settingsByKey[$item['setting_key']] = $item;
        }

        return $settingsByKey;
    }


    // ========== CUSTOMER DASHBOARD ==========
    public function index()
    {
        $this->checkCustomer();

        $customerId = (int) $_SESSION['customer_id'];
        $db = Database::connection();

        // Total orders
        $stmt = $db->prepare(
            "SELECT COUNT(*) AS total FROM orders WHERE customer_id = ?"
        );
        $stmt->execute([$customerId]);
        $totalOrders = (int) $stmt->fetch(PDO::FETCH_ASSOC)['total'];

        // Total wishlist items
        $stmt = $db->prepare("
            SELECT COUNT(*) AS total
            FROM wishlist_items wi
            JOIN wishlists w ON wi.wishlist_id = w.id
            WHERE w.user_id = ?
        ");
        $stmt->execute([$customerId]);
        $wishlistCount = (int) $stmt->fetch(PDO::FETCH_ASSOC)['total'];

        // Total feedback
        $stmt = $db->prepare(
            "SELECT COUNT(*) AS total FROM reviews WHERE customer_id = ?"
        );
        $stmt->execute([$customerId]);
        $feedbackCount = (int) $stmt->fetch(PDO::FETCH_ASSOC)['total'];

        // Recent orders
        $stmt = $db->prepare("
            SELECT *
            FROM orders
            WHERE customer_id = ?
            ORDER BY created_at DESC
            LIMIT 5
        ");
        $stmt->execute([$customerId]);
        $recentOrders = $stmt->fetchAll(PDO::FETCH_ASSOC);

        $settingsByKey = $this->getSettingsByKey();

        $this->view('welcome', [
            'totalOrders' => $totalOrders,
            'wishlistCount' => $wishlistCount,
            'feedbackCount' => $feedbackCount,
            'recentOrders' => $recentOrders,
            'settingsByKey' => $settingsByKey
        ]);
    }


    // ========== CUSTOMER PROFILE ==========
    public function profile()
    {
        $this->checkCustomer();

        $db = Database::connection();

        $stmt = $db->prepare("SELECT * FROM users WHERE id = ?");
        $stmt->execute([$_SESSION['customer_id']]);
        $user = $stmt->fetch(PDO::FETCH_ASSOC);

        $_SESSION['customer_avatar'] = $user['avatar'] ?? null;

        $settingsByKey = $this->getSettingsByKey();

        $this->view('customer/profile', [
            'user' => $user,
            'settingsByKey' => $settingsByKey
        ]);
    }


    // ========== HELPER: PROFILE ERROR REDIRECT ==========
    private function profileError(string $message)
    {
        $_SESSION['error'] = $message;
        header('Location: ' . BASE_URL . '/customer/profile');
        exit;
    }


    // ========== UPDATE PROFILE (WITH PHOTO UPLOAD) ==========
    public function updateProfile()
    {
        $this->checkCustomer();

        if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
            header('Location: ' . BASE_URL . '/customer/profile');
            exit;
        }

        $customerId = (int) $_SESSION['customer_id'];

        $name = trim($_POST['name'] ?? '');
        $email = trim($_POST['email'] ?? '');
        $phone = trim($_POST['phone'] ?? '');
        $address = trim($_POST['address'] ?? '');

        if (
            $name === '' ||
            $email === '' ||
            !filter_var($email, FILTER_VALIDATE_EMAIL)
        ) {
            $this->profileError('Please enter a valid name and email.');
        }

        $db = Database::connection();

        // Check duplicate email
        $stmt = $db->prepare(
            "SELECT id FROM users WHERE email = ? AND id != ?"
        );
        $stmt->execute([$email, $customerId]);

        if ($stmt->fetch()) {
            $this->profileError('This email is already used by another account.');
        }

        // ----- Profile photo -----
        $stmt = $db->prepare("SELECT avatar FROM users WHERE id = ?");
        $stmt->execute([$customerId]);
        $oldAvatar = $stmt->fetchColumn() ?: null;
        $newAvatar = $oldAvatar;

        // Folder: <project>/public/uploads/avatars/
        $uploadDir = dirname(__DIR__, 2) . '/public/uploads/avatars/';

        // Remove current photo (checkbox)
        if (!empty($_POST['remove_avatar'])) {
            if ($oldAvatar && is_file($uploadDir . basename($oldAvatar))) {
                @unlink($uploadDir . basename($oldAvatar));
            }
            $newAvatar = null;
        }

        // Upload new photo
        if (isset($_FILES['avatar']) && $_FILES['avatar']['error'] !== UPLOAD_ERR_NO_FILE) {
            $file = $_FILES['avatar'];

            if ($file['error'] !== UPLOAD_ERR_OK) {
                $this->profileError('Photo upload failed. Please try again.');
            }

            if ($file['size'] > 2 * 1024 * 1024) {
                $this->profileError('Photo is too large. Maximum size is 2 MB.');
            }

            $mime = (new finfo(FILEINFO_MIME_TYPE))->file($file['tmp_name']);
            $allowed = [
                'image/jpeg' => 'jpg',
                'image/png'  => 'png',
                'image/webp' => 'webp',
            ];

            if (!isset($allowed[$mime]) || !@getimagesize($file['tmp_name'])) {
                $this->profileError('Please upload a JPG, PNG or WEBP image.');
            }

            if (!is_dir($uploadDir) && !mkdir($uploadDir, 0777, true)) {
                $this->profileError('Cannot create the upload folder.');
            }

            $fileName = 'avatar_' . $customerId . '_' . bin2hex(random_bytes(8)) . '.' . $allowed[$mime];

            if (!move_uploaded_file($file['tmp_name'], $uploadDir . $fileName)) {
                $this->profileError('Could not save the photo.');
            }

            // Delete the old photo file
            if ($oldAvatar && is_file($uploadDir . basename($oldAvatar))) {
                @unlink($uploadDir . basename($oldAvatar));
            }

            $newAvatar = $fileName;
        }

        // Update user
        $stmt = $db->prepare("
            UPDATE users
            SET name = ?, email = ?, phone = ?, address = ?, avatar = ?, updated_at = NOW()
            WHERE id = ?
        ");

        $stmt->execute([
            $name,
            $email,
            $phone,
            $address,
            $newAvatar,
            $customerId
        ]);

        $_SESSION['customer_name'] = $name;
        $_SESSION['customer_email'] = $email;
        $_SESSION['customer_avatar'] = $newAvatar;

        $_SESSION['success'] = 'Profile updated successfully!';

        header('Location: ' . BASE_URL . '/customer/profile');
        exit;
    }


    // ========== REMOVE PROFILE PHOTO ==========
    public function removeAvatar()
    {
        $this->checkCustomer();

        if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
            header('Location: ' . BASE_URL . '/customer/profile');
            exit;
        }

        $customerId = (int) $_SESSION['customer_id'];
        $db = Database::connection();

        $stmt = $db->prepare("SELECT avatar FROM users WHERE id = ?");
        $stmt->execute([$customerId]);
        $oldAvatar = $stmt->fetchColumn();

        if ($oldAvatar) {
            $file = dirname(__DIR__, 2) . '/public/uploads/avatars/' . basename($oldAvatar);

            if (is_file($file)) {
                @unlink($file);
            }
        }

        $stmt = $db->prepare("UPDATE users SET avatar = NULL, updated_at = NOW() WHERE id = ?");
        $stmt->execute([$customerId]);

        $_SESSION['customer_avatar'] = null;
        $_SESSION['success'] = 'Profile photo removed.';

        header('Location: ' . BASE_URL . '/customer/profile');
        exit;
    }


    // ========== CHANGE PASSWORD FROM PROFILE ==========
    public function changePassword()
    {
        $this->checkCustomer();

        if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
            header('Location: ' . BASE_URL . '/customer/profile');
            exit;
        }

        $customerId = (int) $_SESSION['customer_id'];

        $currentPassword = $_POST['current_password'] ?? '';
        $newPassword = $_POST['new_password'] ?? '';
        $confirmPassword = $_POST['confirm_password'] ?? '';

        $db = Database::connection();

        $stmt = $db->prepare("SELECT password FROM users WHERE id = ?");
        $stmt->execute([$customerId]);
        $user = $stmt->fetch(PDO::FETCH_ASSOC);

        if (!$user || !password_verify($currentPassword, $user['password'])) {
            $_SESSION['error'] = 'Current password is incorrect.';
            header('Location: ' . BASE_URL . '/customer/profile');
            exit;
        }

        if (strlen($newPassword) < 6) {
            $_SESSION['error'] = 'New password must be at least 6 characters.';
            header('Location: ' . BASE_URL . '/customer/profile');
            exit;
        }

        if ($newPassword !== $confirmPassword) {
            $_SESSION['error'] = 'New passwords do not match.';
            header('Location: ' . BASE_URL . '/customer/profile');
            exit;
        }

        $stmt = $db->prepare("
            UPDATE users
            SET password = ?, updated_at = NOW()
            WHERE id = ?
        ");

        $stmt->execute([
            password_hash($newPassword, PASSWORD_DEFAULT),
            $customerId
        ]);

        $_SESSION['success'] = 'Password changed successfully!';

        header('Location: ' . BASE_URL . '/customer/profile');
        exit;
    }


    // ========== CUSTOMER ORDERS ==========
    public function orders()
    {
        $this->checkCustomer();

        $customerId = (int) $_SESSION['customer_id'];
        $db = Database::connection();

        $stmt = $db->prepare("
            SELECT *
            FROM orders
            WHERE customer_id = ?
            ORDER BY created_at DESC
        ");

        $stmt->execute([$customerId]);
        $orders = $stmt->fetchAll(PDO::FETCH_ASSOC);

        $settingsByKey = $this->getSettingsByKey();

        $this->view('customer/orders', [
            'orders' => $orders,
            'settingsByKey' => $settingsByKey
        ]);
    }


    // ========== ORDER DETAIL ==========
    public function orderDetail()
    {
        $this->checkCustomer();

        $id = (int) ($_GET['id'] ?? 0);

        if ($id <= 0) {
            header('Location: ' . BASE_URL . '/customer/orders');
            exit;
        }

        $customerId = (int) $_SESSION['customer_id'];
        $db = Database::connection();

        // Verify order belongs to this customer
        $stmt = $db->prepare("
            SELECT *
            FROM orders
            WHERE id = ? AND customer_id = ?
        ");

        $stmt->execute([$id, $customerId]);
        $order = $stmt->fetch(PDO::FETCH_ASSOC);

        if (!$order) {
            header('Location: ' . BASE_URL . '/customer/orders');
            exit;
        }

        // Order items
        $stmt = $db->prepare("
            SELECT oi.*, p.name AS product_name, p.image AS product_image
            FROM order_items oi
            LEFT JOIN products p ON oi.product_id = p.id
            WHERE oi.order_id = ?
        ");

        $stmt->execute([$id]);
        $orderItems = $stmt->fetchAll(PDO::FETCH_ASSOC);

        $settingsByKey = $this->getSettingsByKey();

        $this->view('customer/order-detail', [
            'order' => $order,
            'orderItems' => $orderItems,
            'settingsByKey' => $settingsByKey
        ]);
    }


    // ========== CUSTOMER WISHLIST ==========
    public function wishlist()
    {
        $this->checkCustomer();

        $customerId = (int) $_SESSION['customer_id'];
        $db = Database::connection();

        $stmt = $db->prepare("
            SELECT
                wi.id,
                wi.created_at,
                p.id AS product_id,
                p.name AS product_name,
                p.price,
                p.image AS product_image,
                p.stock
            FROM wishlist_items wi
            JOIN wishlists w ON wi.wishlist_id = w.id
            JOIN products p ON wi.product_id = p.id
            WHERE w.user_id = ?
            ORDER BY wi.created_at DESC
        ");

        $stmt->execute([$customerId]);
        $wishlistItems = $stmt->fetchAll(PDO::FETCH_ASSOC);

        $settingsByKey = $this->getSettingsByKey();

        $this->view('customer/wishlist', [
            'wishlistItems' => $wishlistItems,
            'settingsByKey' => $settingsByKey
        ]);
    }


    // ========== REMOVE FROM WISHLIST ==========
    public function removeFromWishlist()
    {
        $this->checkCustomer();

        if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
            header('Location: ' . BASE_URL . '/customer/wishlist');
            exit;
        }

        $itemId = (int) ($_POST['wishlist_item_id'] ?? 0);
        $customerId = (int) $_SESSION['customer_id'];

        if ($itemId > 0) {
            $db = Database::connection();

            // Delete only wishlist item belonging to this customer
            $stmt = $db->prepare("
                DELETE wi FROM wishlist_items wi
                JOIN wishlists w ON wi.wishlist_id = w.id
                WHERE wi.id = ? AND w.user_id = ?
            ");

            $stmt->execute([$itemId, $customerId]);
        }

        $_SESSION['success'] = 'Item removed from your wishlist.';

        header('Location: ' . BASE_URL . '/customer/wishlist');
        exit;
    }


    // ========== CUSTOMER FEEDBACK LIST (UPDATED) ==========
    public function feedbacks()
    {
        $this->checkCustomer();

        $customerId = (int) $_SESSION['customer_id'];
        $db = Database::connection();

        // Get feedback and product name
        $stmt = $db->prepare("
            SELECT r.*, p.name AS product_name
            FROM reviews r
            LEFT JOIN products p ON r.product_id = p.id
            WHERE r.customer_id = ?
            ORDER BY r.created_at DESC
        ");
        $stmt->execute([$customerId]);
        $feedbacks = $stmt->fetchAll(PDO::FETCH_ASSOC);

        // Product names for the suggestion list in the form
        $stmt = $db->query("SELECT name FROM products ORDER BY name ASC");
        $products = $stmt->fetchAll(PDO::FETCH_ASSOC);

        $settingsByKey = $this->getSettingsByKey();

        $this->view('customer/feedback', [
            'feedbacks'     => $feedbacks,
            'products'      => $products,
            'settingsByKey' => $settingsByKey
        ]);
    }


    // ========== STORE CUSTOMER FEEDBACK (UPDATED - FIXED) ==========
    public function storeFeedback()
    {
        $this->checkCustomer();

        if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
            header('Location: ' . BASE_URL . '/customer/feedbacks');
            exit;
        }

        $customerId  = (int) $_SESSION['customer_id'];

        $subject     = trim($_POST['subject'] ?? '');
        $productName = trim($_POST['product_name'] ?? '');
        $rating      = (int) ($_POST['rating'] ?? 0);
        $message     = trim($_POST['message'] ?? '');

        // Validate required fields (product is optional)
        if ($subject === '' || $rating < 1 || $rating > 5 || mb_strlen($message) < 5) {
            $_SESSION['error'] = 'Please fill in the subject, rating and a message of at least 5 characters.';
            header('Location: ' . BASE_URL . '/customer/feedbacks');
            exit;
        }

        $db = Database::connection();

        // Product is optional: only look it up when the customer typed one
        $productId = null;

        if ($productName !== '') {
            // 1) exact match (case-insensitive)
            $stmt = $db->prepare("
                SELECT id FROM products
                WHERE LOWER(name) = LOWER(?)
                LIMIT 1
            ");
            $stmt->execute([$productName]);
            $product = $stmt->fetch(PDO::FETCH_ASSOC);

            // 2) partial match, e.g. "vitamin c" finds "Vitamin C Serum 30ml"
            if (!$product) {
                $like = '%' . str_replace(['%', '_'], ['\\%', '\\_'], $productName) . '%';

                $stmt = $db->prepare("
                    SELECT id FROM products
                    WHERE name LIKE ?
                    ORDER BY name ASC
                    LIMIT 1
                ");
                $stmt->execute([$like]);
                $product = $stmt->fetch(PDO::FETCH_ASSOC);
            }

            if (!$product) {
                $_SESSION['error'] = 'Product not found. Please enter a valid product name.';
                header('Location: ' . BASE_URL . '/customer/feedbacks');
                exit;
            }

            $productId = (int) $product['id'];
        }

        // Save feedback (product_id can be NULL)
        $stmt = $db->prepare("
            INSERT INTO reviews
            (customer_id, product_id, subject, rating, message, created_at)
            VALUES (?, ?, ?, ?, ?, NOW())
        ");
        $stmt->execute([$customerId, $productId, $subject, $rating, $message]);

        $_SESSION['success'] = 'Feedback submitted successfully!';

        header('Location: ' . BASE_URL . '/customer/feedbacks');
        exit;
    }


    // ========== DELETE CUSTOMER FEEDBACK ==========
    public function deleteFeedback()
    {
        $this->checkCustomer();

        if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
            header('Location: ' . BASE_URL . '/customer/feedbacks');
            exit;
        }

        $feedbackId = (int) ($_POST['feedback_id'] ?? 0);
        $customerId = (int) $_SESSION['customer_id'];

        if ($feedbackId > 0) {
            $db = Database::connection();

            // Delete only feedback belonging to this customer
            $stmt = $db->prepare("
                DELETE FROM reviews
                WHERE id = ? AND customer_id = ?
            ");

            $stmt->execute([$feedbackId, $customerId]);
        }

        $_SESSION['success'] = 'Feedback deleted successfully!';

        header('Location: ' . BASE_URL . '/customer/feedbacks');
        exit;
    }


    // ========== CUSTOMER SETTINGS ==========
    public function settings()
    {
        $this->checkCustomer();

        $db = Database::connection();

        $stmt = $db->prepare("SELECT * FROM users WHERE id = ?");
        $stmt->execute([$_SESSION['customer_id']]);
        $user = $stmt->fetch(PDO::FETCH_ASSOC);

        $settingsByKey = $this->getSettingsByKey();

        $this->view('customer/settings', [
            'user' => $user,
            'settingsByKey' => $settingsByKey
        ]);
    }


    // ========== UPDATE CUSTOMER SETTINGS ==========
    public function updateSettings()
    {
        $this->checkCustomer();

        if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
            header('Location: ' . BASE_URL . '/customer/settings');
            exit;
        }

        $customerId = (int) $_SESSION['customer_id'];
        $action = $_POST['action'] ?? '';

        $db = Database::connection();

        // Change password
        if ($action === 'change_password') {
            $currentPassword = $_POST['current_password'] ?? '';
            $newPassword = $_POST['new_password'] ?? '';
            $confirmPassword = $_POST['confirm_password'] ?? '';

            $stmt = $db->prepare("SELECT password FROM users WHERE id = ?");
            $stmt->execute([$customerId]);
            $user = $stmt->fetch(PDO::FETCH_ASSOC);

            if (!$user || !password_verify($currentPassword, $user['password'])) {
                $_SESSION['error'] = 'Current password is incorrect.';
                header('Location: ' . BASE_URL . '/customer/settings');
                exit;
            }

            if (strlen($newPassword) < 6) {
                $_SESSION['error'] = 'New password must be at least 6 characters.';
                header('Location: ' . BASE_URL . '/customer/settings');
                exit;
            }

            if ($newPassword !== $confirmPassword) {
                $_SESSION['error'] = 'New passwords do not match.';
                header('Location: ' . BASE_URL . '/customer/settings');
                exit;
            }

            $stmt = $db->prepare("
                UPDATE users
                SET password = ?, updated_at = NOW()
                WHERE id = ?
            ");

            $stmt->execute([
                password_hash($newPassword, PASSWORD_DEFAULT),
                $customerId
            ]);

            $_SESSION['success'] = 'Password changed successfully!';

            header('Location: ' . BASE_URL . '/customer/settings');
            exit;
        }

        // Delete account
        if ($action === 'delete_account') {
            $stmt = $db->prepare("DELETE FROM users WHERE id = ?");
            $stmt->execute([$customerId]);

            session_unset();
            session_destroy();

            header('Location: ' . BASE_URL . '/customer/login');
            exit;
        }

        header('Location: ' . BASE_URL . '/customer/settings');
        exit;
    }
}

