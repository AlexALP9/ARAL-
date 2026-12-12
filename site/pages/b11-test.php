<?php
// Local B11 endpoint. Preview by default; SMTP requires explicit external configuration.
declare(strict_types=1);
ini_set('display_errors', '0');
require_once dirname(__DIR__, 2).'/aral-b2b-private/mailer.php';
$config = \Aral\B2B\loadConfig();
header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');
header('X-Content-Type-Options: nosniff');
function reply(int $status, array $body): never {
    http_response_code($status);
    echo json_encode($body, JSON_UNESCAPED_UNICODE | JSON_INVALID_UTF8_SUBSTITUTE);
    exit;
}
function reject(int $status, array $errors): never {
    global $config;
    $preview = ($config['mode'] ?? null) === 'preview';
    reply($status, ['ok'=>false, 'mode'=>$preview ? 'preview' : 'smtp', 'test'=>$preview, 'sent'=>false,
        'message'=>$preview ? 'Тестовая заявка. Письмо не отправлено' : 'Письмо не отправлено.', 'errors'=>$errors]);
}
if (!in_array($_SERVER['REMOTE_ADDR'] ?? '', ['127.0.0.1', '::1'], true)) {
    reject(403, ['form'=>'Обработчик доступен только на локальном компьютере.']);
}
if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    header('Allow: POST');
    reject(405, ['form'=>'Используйте форму заявки для предпросмотра.']);
}
if (strtolower(trim(explode(';', $_SERVER['CONTENT_TYPE'] ?? '')[0])) !== 'application/json') {
    reject(415, ['form'=>'Ожидаются данные формы в формате JSON.']);
}
$raw = file_get_contents('php://input', false, null, 0, 65537);
if ($raw === false || strlen($raw) > 65536) {
    reject(413, ['form'=>'Заявка слишком большая. Сократите комментарий или список товаров.']);
}
try { $data = json_decode($raw, true, 32, JSON_THROW_ON_ERROR); }
catch (JsonException $e) { reject(400, ['form'=>'Не удалось прочитать заявку. Повторите заполнение формы.']); }
if (!is_array($data) || array_is_list($data)) {
    reject(400, ['form'=>'Неверный формат заявки.']);
}
$errors = [];
function field(array $data, string $key, string $label, int $max, bool $required, array &$errors): string {
    $value = $data[$key] ?? '';
    if (!is_string($value)) { $errors[$key] = $label.': введите текст.'; return ''; }
    $value = trim($value);
    $length = preg_match_all('/./us', $value);
    if ($required && $value === '') { $errors[$key] = 'Заполните поле «'.$label.'».'; }
    elseif ($length === false || $length > $max) { $errors[$key] = $label.': не более '.$max.' символов.'; }
    elseif (preg_match('/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/', $value) || ($key !== 'comment' && preg_match('/[\r\n]/', $value))) {
        $errors[$key] = $label.': удалите недопустимые управляющие символы.';
    }
    return $value;
}
$name = field($data, 'name', 'ФИО', 100, true, $errors);
$company = field($data, 'company', 'Компания', 120, true, $errors);
$phone = field($data, 'phone', 'Телефон', 30, true, $errors);
$email = field($data, 'email', 'Электронная почта', 150, true, $errors);
$comment = field($data, 'comment', 'Комментарий', 1000, false, $errors);
$volume = field($data, 'volume', 'Планируемый объём', 160, false, $errors);
if (!isset($errors['email']) && !filter_var($email, FILTER_VALIDATE_EMAIL)) {
    $errors['email'] = 'Введите корректный e-mail, например name@example.com.';
}
$digits = preg_replace('/\D/', '', $phone);
if (!isset($errors['phone']) && (strlen($digits) < 7 || strlen($digits) > 15 || !preg_match('/^\+?[0-9 ()\-\.]+$/D', $phone))) {
    $errors['phone'] = 'Введите телефон с кодом: от 7 до 15 цифр.';
}
try {
    $catalog = json_decode(file_get_contents(__DIR__.'/../current/catalog/ARAL_PUBLIC_CATALOG_v1.json'), true, 64, JSON_THROW_ON_ERROR);
    if (!isset($catalog['products']) || !is_array($catalog['products'])) { throw new RuntimeException('Catalog unavailable'); }
    $bySku = [];
    foreach ($catalog['products'] as $product) {
        foreach ($product['variants'] as $variant) {
            if (isset($bySku[(string)$variant['sku']])) { throw new RuntimeException('Duplicate SKU'); }
            $bySku[(string)$variant['sku']] = ['name'=>$product['commercial_name'], 'pack'=>str_replace(' L', ' л', $variant['volume'])];
        }
    }
} catch (Throwable $e) {
    reject(503, ['form'=>'Каталог временно недоступен. Предпросмотр не сформирован.']);
}
$requested = $data['items'] ?? [];
$items = [];
if (!is_array($requested) || !array_is_list($requested) || count($requested) > 200) {
    $errors['items'] = 'Передайте список товаров (не более 200 строк).';
} else {
    foreach ($requested as $index => $item) {
        $key = 'items.'.($index + 1);
        $prefix = 'Товар '.($index + 1).': ';
        if (!is_array($item)) { $errors[$key] = $prefix.'неверный формат строки.'; continue; }
        $sku = $item['sku'] ?? null;
        $pack = $item['pack'] ?? null;
        $qty = $item['qty'] ?? null;
        $known = is_string($sku) ? ($bySku[$sku] ?? null) : null;
        if ($known === null) { $errors[$key.'.sku'] = $prefix.'выберите существующий артикул из каталога.'; }
        elseif (!is_string($pack) || str_replace(' L', ' л', trim($pack)) !== $known['pack']) {
            $errors[$key.'.pack'] = $prefix.'фасовка не соответствует артикулу '.$sku.'. Выберите '.$known['pack'].'.';
        }
        // Match the existing form limit; reject floats, booleans, signs and zero.
        $qtyValid = (is_int($qty) || is_string($qty)) && preg_match('/^[1-9][0-9]{0,3}$/D', (string)$qty);
        if (!$qtyValid) { $errors[$key.'.qty'] = $prefix.'количество должно быть целым числом от 1 до 9999.'; }
        if ($known !== null && $qtyValid) {
            $items[] = ['sku'=>$sku, 'name'=>$known['name'], 'pack'=>$known['pack'], 'qty'=>(int)$qty];
        }
    }
}
if ($errors) { reject(422, $errors); }
require_once __DIR__.'/b11-email-template.php';
$html = renderB11Email(compact('name', 'company', 'phone', 'email', 'volume', 'comment'), $items);
$outcome = \Aral\B2B\processRequest($config, $html, $email, $name);
reply($outcome['status'], $outcome['body']);
