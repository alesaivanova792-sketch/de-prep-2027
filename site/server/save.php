<?php
declare(strict_types=1);
header('Content-Type: application/json; charset=utf-8');

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['ok' => false, 'message' => 'Метод не разрешён']);
    exit;
}

try {
    // ВНИМАНИЕ: Если у вас пароль от MySQL не пустой, укажите его вторым параметром вместо ''
    $pdo = new PDO(
        'mysql:host=localhost;dbname=language_portal;charset=utf8mb4',
        'root', 
        '', 
        [
            PDO::ATTR_ERRMODE            => PDO::ERRMODE_EXCEPTION,
            PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
        ]
    );
} catch (PDOException $e) {
    http_response_code(500);
    echo json_encode(['ok' => false, 'message' => 'Нет соединения с БД']);
    exit;
}

$raw  = file_get_contents('php://input');
$data = json_decode($raw, true);

if (!is_array($data)) {
    http_response_code(400);
    echo json_encode(['ok' => false, 'message' => 'Некорректный JSON']);
    exit;
}

$fio      = trim((string)($data['fio']       ?? ''));
$phone    = trim((string)($data['phone']     ?? ''));
$email    = trim((string)($data['email']     ?? ''));
$courseId = (int)($data['course_id']         ?? 0);

$errors = [];

if ($fio === '' || !preg_match('/^[А-Яа-яЁё\s]+$/u', $fio)) {
    $errors['fio'] = 'Только кириллица и пробелы';
}
if (!preg_match('/^\+7\(\d{3}\)-\d{3}-\d{2}-\d{2}$/', $phone)) {
    $errors['phone'] = 'Формат +7(XXX)-XXX-XX-XX';
}
if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    $errors['email'] = 'Некорректный e-mail';
}
if ($courseId <= 0) {
    $errors['course'] = 'Выберите курс';
}

// Проверяем, существует ли такой курс в базе
if (!$errors) {
    $chk = $pdo->prepare('SELECT 1 FROM courses WHERE id = ?');
    $chk->execute([$courseId]);
    if (!$chk->fetchColumn()) {
        $errors['course'] = 'Такого курса нет';
    }
}

if ($errors) {
    http_response_code(422);
    echo json_encode(['ok' => false, 'errors' => $errors], JSON_UNESCAPED_UNICODE);
    exit;
}

try {
    $stmt = $pdo->prepare(
        'INSERT INTO applications (fio, phone, email, course_id, consent)
         VALUES (?, ?, ?, ?, 1)'
    );
    $stmt->execute([$fio, $phone, $email, $courseId]);

    echo json_encode(
        ['ok' => true, 'id' => (int)$pdo->lastInsertId()],
        JSON_UNESCAPED_UNICODE
    );
} catch (PDOException $e) {
    http_response_code(500);
    echo json_encode(['ok' => false, 'message' => 'Ошибка сохранения']);
}