<?php
// Reusable email body. Rendering only: no transport and no recipient configuration.
declare(strict_types=1);
function renderB11Email(array $contacts, array $items): string {
    $escape = static fn($value): string => htmlspecialchars((string)$value, ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8');
    $html = '<div lang="ru" style="width:100%;max-width:100%;box-sizing:border-box;font-family:Arial,sans-serif;font-size:14px;line-height:1.5;color:#102745;overflow-wrap:anywhere;">';
    $html .= '<div style="padding:12px;background-color:#f3f7fc;box-sizing:border-box;margin:0 0 16px;overflow-wrap:anywhere;">';
    $labels = ['name'=>'ФИО', 'company'=>'Компания', 'phone'=>'Телефон', 'email'=>'E-mail', 'volume'=>'Планируемый объём', 'comment'=>'Комментарий'];
    foreach ($labels as $key => $label) {
        $value = $contacts[$key] ?? '';
        if (($key === 'volume' || $key === 'comment') && $value === '') { continue; }
        $html .= '<p style="margin:0 0 6px;overflow-wrap:anywhere;"><strong>'.$label.':</strong> '.nl2br($escape($value), false).'</p>';
    }
    $html .= '</div>';
    if ($items) {
        $html .= '<table aria-label="Товары в заявке" cellpadding="0" cellspacing="0" width="100%" style="width:100%;max-width:100%;border-collapse:collapse;table-layout:fixed;font-family:Arial,sans-serif;font-size:13px;line-height:1.45;margin:0;">';
        $html .= '<thead><tr>';
        $headers = ['Артикул'=>20, 'Наименование'=>36, 'Фасовка'=>18, 'Количество'=>26];
        foreach ($headers as $label => $width) {
            $html .= '<th scope="col" width="'.$width.'%" style="width:'.$width.'%;padding:8px 6px;border:1px solid #b9cde2;background-color:#0a3266;color:#ffffff;font-size:12px;font-weight:bold;text-align:left;vertical-align:top;overflow-wrap:anywhere;">'.$label.'</th>';
        }
        $html .= '</tr></thead><tbody>';
        foreach ($items as $item) {
            $html .= '<tr>';
            foreach (['sku', 'name', 'pack', 'qty'] as $key) {
                $html .= '<td style="padding:8px 6px;border:1px solid #b9cde2;background-color:#ffffff;text-align:left;vertical-align:top;overflow-wrap:anywhere;word-wrap:break-word;">'.$escape($item[$key]).'</td>';
            }
            $html .= '</tr>';
        }
        $html .= '</tbody></table>';
    } else {
        $html .= '<p style="margin:0;">Без выбранных товаров</p>';
    }
    return $html.'</div>';
}
