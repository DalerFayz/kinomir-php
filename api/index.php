<?php

declare(strict_types=1);

require __DIR__ . '/bootstrap.php';

load_env(dirname(__DIR__));

$domain = env_value('DOMAIN', '*');
header('Access-Control-Allow-Origin: ' . $domain);
header('Access-Control-Allow-Methods: GET, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type, Authorization');

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(204);
    exit;
}

if ($_SERVER['REQUEST_METHOD'] !== 'GET') {
    error_response('Method not allowed', 405);
}

$path = trim((string)($_GET['path'] ?? ''), '/');

if ($path === '' || $path === 'health') {
    json_response(['status' => 'ok']);
}

try {
    $pdo = db_connection();
} catch (Throwable $e) {
    error_response('Database temporarily unavailable', 503);
}

if ($path === 'categories') {
    $stmt = $pdo->query('SELECT cid, category_name, category_image FROM tbl_category ORDER BY cid ASC');
    $rows = $stmt->fetchAll();
    json_response($rows);
}

if ($path === 'movies') {
    $page = filter_input(INPUT_GET, 'page', FILTER_VALIDATE_INT);
    $page = ($page !== false && $page !== null && $page > 0) ? $page : 1;

    $catId = filter_input(INPUT_GET, 'cat_id', FILTER_VALIDATE_INT);
    $catId = ($catId !== false && $catId !== null && $catId > 0) ? $catId : null;

    $pageSize = 20;
    $offset = ($page - 1) * $pageSize;

    if ($catId !== null) {
        $countStmt = $pdo->prepare('SELECT COUNT(*) FROM tbl_gallery WHERE video_status = 1 AND cat_id = :cat_id');
        $countStmt->execute(['cat_id' => $catId]);

        $listStmt = $pdo->prepare(
            'SELECT id, cat_id, video_title, video_url, video_id, video_thumbnail, video_type
             FROM tbl_gallery
             WHERE video_status = 1 AND cat_id = :cat_id
             ORDER BY id DESC
             LIMIT :lim OFFSET :off'
        );
        $listStmt->bindValue(':cat_id', $catId, PDO::PARAM_INT);
    } else {
        $countStmt = $pdo->query('SELECT COUNT(*) FROM tbl_gallery WHERE video_status = 1');

        $listStmt = $pdo->prepare(
            'SELECT id, cat_id, video_title, video_url, video_id, video_thumbnail, video_type
             FROM tbl_gallery
             WHERE video_status = 1
             ORDER BY id DESC
             LIMIT :lim OFFSET :off'
        );
    }

    $total = (int)$countStmt->fetchColumn();
    $totalPages = max(1, (int)ceil($total / $pageSize));

    $listStmt->bindValue(':lim', $pageSize, PDO::PARAM_INT);
    $listStmt->bindValue(':off', $offset, PDO::PARAM_INT);
    $listStmt->execute();

    $items = $listStmt->fetchAll();

    json_response([
        'items' => $items,
        'page' => $page,
        'page_size' => $pageSize,
        'total' => $total,
        'total_pages' => $totalPages,
    ]);
}

if (preg_match('#^movies/(\d+)$#', $path, $matches) === 1) {
    $movieId = (int)$matches[1];

    $stmt = $pdo->prepare(
        'SELECT g.id, g.cat_id, c.category_name, g.video_title, g.video_url, g.video_id,
                g.video_thumbnail, g.video_duration, g.video_description, g.video_type,
                g.total_views, g.date_time
         FROM tbl_gallery g
         INNER JOIN tbl_category c ON c.cid = g.cat_id
         WHERE g.id = :id AND g.video_status = 1
         LIMIT 1'
    );

    $stmt->execute(['id' => $movieId]);
    $movie = $stmt->fetch();

    if ($movie === false) {
        error_response('Movie not found', 404);
    }

    json_response($movie);
}

error_response('Not found', 404);
