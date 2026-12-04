<?php
declare(strict_types=1);

header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');
header('X-Content-Type-Options: nosniff');
header('X-Robots-Tag: noindex');

function reply(int $status, array $data): void {
    http_response_code($status);
    echo json_encode($data, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
    exit;
}

function prepared_address($value): string {
    if (!is_string($value) || $value === '' || strlen($value) > 2048 || preg_match('/[\x00-\x20\x7f]/', $value)) {
        throw new InvalidArgumentException('Geçerli bir web adresi girin.');
    }
    $address = preg_match('~^[a-z][a-z0-9+.-]*://~i', $value) ? $value : 'https://' . $value;
    try { $parts = parse_url($address); }
    catch (ValueError $error) { throw new InvalidArgumentException('Adres çözümlenemedi.'); }
    if ($parts === false) throw new InvalidArgumentException('Adres çözümlenemedi.');
    $scheme = strtolower((string) ($parts['scheme'] ?? ''));
    $host = strtolower((string) ($parts['host'] ?? ''));
    if (!in_array($scheme, ['http', 'https'], true) || !str_contains($host, '.') || isset($parts['user']) || isset($parts['pass'])
        || filter_var($host, FILTER_VALIDATE_IP) || !filter_var($host, FILTER_VALIDATE_DOMAIN, FILTER_FLAG_HOSTNAME)) {
        throw new InvalidArgumentException('Yalnızca kullanıcı bilgisi içermeyen HTTP veya HTTPS alan adları sorgulanabilir.');
    }
    $port = isset($parts['port']) ? ':' . $parts['port'] : '';
    return $scheme . '://' . $host . $port . ($parts['path'] ?? '/');
}

function key_and_directory(): array {
    // The key lives one level above this website's document root, never in dist/.
    $directory = dirname(__DIR__, 2) . DIRECTORY_SEPARATOR . 'sibertoplum-private';
    $keyFile = $directory . DIRECTORY_SEPARATOR . 'safe-browsing.key';
    $key = is_file($keyFile) ? trim((string) file_get_contents($keyFile)) : '';
    return [$key, $directory];
}

function read_varint(string $bytes, int &$offset): int {
    $value = 0;
    for ($shift = 0; $shift <= 56; $shift += 7) {
        if ($offset >= strlen($bytes)) throw new RuntimeException('Eksik protobuf verisi.');
        $byte = ord($bytes[$offset++]);
        $value |= ($byte & 0x7f) << $shift;
        if (($byte & 0x80) === 0) return $value;
    }
    throw new RuntimeException('Geçersiz protobuf sayısı.');
}

function read_field(string $bytes, int &$offset): array {
    $tag = read_varint($bytes, $offset);
    $number = $tag >> 3;
    $wire = $tag & 7;
    if ($number < 1) throw new RuntimeException('Geçersiz protobuf alanı.');
    if ($wire === 0) return [$number, $wire, read_varint($bytes, $offset)];
    if ($wire === 1 || $wire === 5) {
        $size = $wire === 1 ? 8 : 4;
        if ($offset + $size > strlen($bytes)) throw new RuntimeException('Eksik protobuf alanı.');
        $offset += $size;
        return [$number, $wire, null];
    }
    if ($wire !== 2) throw new RuntimeException('Desteklenmeyen protobuf alanı.');
    $size = read_varint($bytes, $offset);
    if ($size < 0 || $offset + $size > strlen($bytes)) throw new RuntimeException('Geçersiz protobuf uzunluğu.');
    $value = substr($bytes, $offset, $size);
    $offset += $size;
    return [$number, $wire, $value];
}

function parse_safe_browsing_response(string $bytes): array {
    if ($bytes === '' || strlen($bytes) > 65536) throw new RuntimeException('Geçersiz yanıt uzunluğu.');
    $offset = 0;
    $flagged = false;
    $duration = 0;
    $durationFound = false;
    while ($offset < strlen($bytes)) {
        [$number, $wire, $value] = read_field($bytes, $offset);
        if ($number === 1) {
            if ($wire !== 2) throw new RuntimeException('Geçersiz tehdit alanı.');
            $flagged = true;
        }
        if ($number === 2) {
            if ($wire !== 2) throw new RuntimeException('Geçersiz süre alanı.');
            $durationFound = true;
            $innerOffset = 0;
            while ($innerOffset < strlen($value)) {
                [$innerNumber, $innerWire, $innerValue] = read_field($value, $innerOffset);
                if ($innerNumber === 1 && $innerWire === 0) $duration = $innerValue;
            }
        }
    }
    if (!$durationFound) throw new RuntimeException('Önbellek süresi eksik.');
    return [$flagged, $duration];
}

[$apiKey, $privateDirectory] = key_and_directory();
$keyReady = $apiKey !== '';
$curlReady = function_exists('curl_init');
$storageDirectory = sys_get_temp_dir() . DIRECTORY_SEPARATOR . 'sibertoplum-reputation';
$storageReady = is_writable(sys_get_temp_dir());
$ready = $keyReady && $curlReady && $storageReady;
$action = $_GET['action'] ?? '';

if ($action === 'status') {
    if ($_SERVER['REQUEST_METHOD'] !== 'GET') reply(405, ['message' => 'Yöntem desteklenmiyor.']);
    reply(200, ['available' => $ready, 'reason' => $ready ? null : (!$keyReady ? 'key-unavailable' : (!$curlReady ? 'curl-unavailable' : 'storage-unavailable'))]);
}
if ($action !== 'check') reply(404, ['message' => 'İşlem bulunamadı.']);
if ($_SERVER['REQUEST_METHOD'] !== 'POST') reply(405, ['message' => 'Yöntem desteklenmiyor.']);
if (!$ready) reply(503, ['message' => 'Canlı sorgu yapılandırılmadı.']);
if (!preg_match('~^application/json(?:;|$)~i', (string) ($_SERVER['CONTENT_TYPE'] ?? ''))) reply(415, ['message' => 'JSON gövdesi gerekli.']);
$origin = $_SERVER['HTTP_ORIGIN'] ?? '';
if ($origin !== '' && $origin !== 'https://' . ($_SERVER['HTTP_HOST'] ?? '')) reply(403, ['message' => 'Bu istek kabul edilmedi.']);
$body = file_get_contents('php://input', false, null, 0, 4097);
if ($body === false || strlen($body) > 4096) reply(413, ['message' => 'İstek çok uzun.']);
$payload = json_decode($body, true);
try { $address = prepared_address($payload['address'] ?? null); }
catch (InvalidArgumentException $error) { reply(400, ['message' => $error->getMessage()]); }

// Store only a hash of the submitted URL. Google requires respecting cacheDuration.
$cacheDirectory = $storageDirectory . DIRECTORY_SEPARATOR . 'cache';
if (!is_dir($cacheDirectory) && !mkdir($cacheDirectory, 0700, true)) reply(503, ['message' => 'Canlı sorgu şu anda kullanılamıyor.']);
$cacheFile = $cacheDirectory . DIRECTORY_SEPARATOR . hash('sha256', $address) . '.json';
$cached = is_file($cacheFile) ? json_decode((string) file_get_contents($cacheFile), true) : null;
if (is_array($cached) && ($cached['expires'] ?? 0) > time()) reply(200, $cached['result']);

// A small global limit protects the anonymous endpoint without storing visitor IPs.
$rateFile = $storageDirectory . DIRECTORY_SEPARATOR . 'rate-limit.json';
$handle = fopen($rateFile, 'c+');
if ($handle === false || !flock($handle, LOCK_EX)) reply(503, ['message' => 'Canlı sorgu şu anda kullanılamıyor.']);
$recent = json_decode((string) stream_get_contents($handle), true);
$recent = array_values(array_filter(is_array($recent) ? $recent : [], static fn($at) => is_int($at) && $at > time() - 60));
if (count($recent) >= 15) { flock($handle, LOCK_UN); fclose($handle); reply(429, ['message' => 'Bir dakika sonra tekrar deneyin.']); }
$recent[] = time();
rewind($handle);
ftruncate($handle, 0);
fwrite($handle, json_encode($recent));
fflush($handle);
flock($handle, LOCK_UN);
fclose($handle);

$endpoint = 'https://safebrowsing.googleapis.com/v5/urls:search?' . http_build_query(['urls' => $address], '', '&', PHP_QUERY_RFC3986);
$curl = curl_init($endpoint);
curl_setopt_array($curl, [
    CURLOPT_RETURNTRANSFER => true,
    CURLOPT_CONNECTTIMEOUT => 3,
    CURLOPT_TIMEOUT => 7,
    CURLOPT_FOLLOWLOCATION => false,
    CURLOPT_HTTPHEADER => ['Accept: application/json', 'x-goog-api-key: ' . $apiKey],
]);
$response = curl_exec($curl);
$httpStatus = curl_getinfo($curl, CURLINFO_RESPONSE_CODE);
curl_close($curl);
if (!is_string($response) || $httpStatus !== 200) reply(502, ['message' => 'Tehdit listesine şu anda ulaşılamadı.', 'reason' => 'upstream-http-' . $httpStatus]);
try { [$flagged, $seconds] = parse_safe_browsing_response($response); }
catch (RuntimeException $error) { reply(502, ['message' => 'Tehdit listesi yanıtı okunamadı.']); }
$result = ['status' => $flagged ? 'flagged' : 'no-match', 'checkedAt' => gmdate('Y-m-d\TH:i:s\Z')];
$ttl = (int) floor(min($seconds, $flagged ? 1800 : 86400));
if ($ttl > 0) file_put_contents($cacheFile, json_encode(['expires' => time() + $ttl, 'result' => $result]), LOCK_EX);
reply(200, $result);
