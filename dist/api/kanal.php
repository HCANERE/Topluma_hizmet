<?php
// Yalnız projenin herkese açık yayınları. İstek cismi, çerez ve ziyaretçi başlıkları aktarılmaz.
declare(strict_types=1);
const CHANNEL_ID = 'UC3-PCL6wctbrR-nEqdBRb2g';
const FEED_TTL = 900;
const VIDEO_PATTERN = '/\A[A-Za-z0-9_-]{11}\z/';

function channelGet(string $url, int $limit): string {
    if (!function_exists('curl_init')) return '';
    $client = curl_init($url);
    $result = '';
    curl_setopt_array($client, [
        CURLOPT_CONNECTTIMEOUT => 3, CURLOPT_TIMEOUT => 7,
        CURLOPT_FOLLOWLOCATION => false, CURLOPT_PROTOCOLS => CURLPROTO_HTTPS,
        CURLOPT_USERAGENT => 'GuvenliDijitalToplum/1.0 (+https://sibertoplum.omeratici.com/)',
        CURLOPT_WRITEFUNCTION => static function ($curl, string $part) use (&$result, $limit): int {
            if (strlen($result) + strlen($part) > $limit) return 0;
            $result .= $part;
            return strlen($part);
        }
    ]);
    $success = curl_exec($client);
    $status = curl_getinfo($client, CURLINFO_RESPONSE_CODE);
    curl_close($client);
    return $success && $status === 200 ? $result : '';
}

function parseChannelFeed(string $body): array {
    if (!$body || !function_exists('simplexml_load_string') || stripos($body, '<!DOCTYPE') !== false) return [];
    $xml = @simplexml_load_string($body, 'SimpleXMLElement', LIBXML_NONET | LIBXML_NOCDATA);
    if ($xml === false) return [];
    $items = [];
    foreach ($xml->children('http://www.w3.org/2005/Atom')->entry as $entry) {
        $yt = $entry->children('http://www.youtube.com/xml/schemas/2015');
        $id = (string) $yt->videoId;
        $title = trim((string) $entry->title);
        if ((string) $yt->channelId !== CHANNEL_ID || !preg_match(VIDEO_PATTERN, $id) ||
            $title === '' || strlen($title) > 512) continue;
        $short = strpos((string) $entry->link->attributes()['href'], '/shorts/') !== false;
        $items[$id] = ['id' => $id, 'title' => $title, 'short' => $short];
        if (count($items) >= 15) break;
    }
    return array_values($items);
}

// Aynı önbelleği paylaşan ziyaretçiler için bir istek yeterlidir.
function channelCache(string $file, int $ttl, callable $get): string {
    $handle = @fopen($file, 'c+b');
    if (!$handle) return $get();
    try {
        if (!flock($handle, LOCK_EX)) return '';
        $saved = json_decode((string) stream_get_contents($handle), true);
        $now = time();
        $value = base64_decode($saved['data'] ?? '', true) ?: '';
        if (($saved['next'] ?? 0) > $now) return $value;
        $fresh = $get();
        $updated = $fresh !== '' ? $now : ($saved['updated'] ?? 0);
        if ($fresh !== '') $value = $fresh;
        elseif ($now - $updated > 86400) $value = '';
        $record = ['data' => base64_encode($value), 'updated' => $updated, 'next' => $now + ($fresh === '' ? 120 : $ttl)];
        rewind($handle);
        ftruncate($handle, 0);
        fwrite($handle, json_encode($record));
        return $value;
    } finally {
        fclose($handle);
    }
}

function serveChannel(): void {
    header('X-Content-Type-Options: nosniff');
    if (!in_array($_SERVER['REQUEST_METHOD'], ['GET','HEAD'], true)) {
        header('Allow: GET, HEAD');
        http_response_code(405);
        return;
    }
    $cover = $_GET['kapak'] ?? null;
    if ($cover !== null && (!is_string($cover) || !preg_match(VIDEO_PATTERN, $cover))) {
        http_response_code(400);
        return;
    }
    $prefix = sys_get_temp_dir() . DIRECTORY_SEPARATOR . 'tod-channel-v3-' . substr(hash('sha256', __DIR__ . CHANNEL_ID), 0, 20);
    $data = channelCache($prefix . '.json', FEED_TTL, static function (): string {
        $list = parseChannelFeed(channelGet('https://www.youtube.com/feeds/videos.xml?channel_id=' . CHANNEL_ID, 524288));
        return $list ? (string) json_encode($list, JSON_UNESCAPED_UNICODE) : '';
    });
    if ($cover === null) {
        header('Content-Type: application/json; charset=utf-8');
        header('Cache-Control: no-store');
        echo $data ?: '[]';
        return;
    }
    $ids = array_column(json_decode($data ?: '[]', true), 'id');
    if (!in_array($cover, $ids, true)) {
        http_response_code(404);
        return;
    }
    $image = channelCache($prefix . '-' . $cover . '.jpg.json', 21600, static function () use ($cover): string {
        $jpg = channelGet('https://i.ytimg.com/vi/' . $cover . '/hqdefault.jpg', 512000);
        return strncmp($jpg, "\xFF\xD8\xFF", 3) === 0 ? $jpg : '';
    });
    if (!$image) {
        http_response_code(404);
        return;
    }
    header('Content-Type: image/jpeg');
    header('Cache-Control: public, max-age=21600');
    echo $image;
}
if (PHP_SAPI !== 'cli') serveChannel();
