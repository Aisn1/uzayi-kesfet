<?php
// Formun yalnızca POST isteğiyle çalışmasına izin ver.
if ($_SERVER["REQUEST_METHOD"] !== "POST") {
    header("Location: index.html");
    exit;
}

// Gelen verileri güvenli şekilde temizle.
$name = htmlspecialchars(trim($_POST["name"] ?? ""), ENT_QUOTES, "UTF-8");
$email = htmlspecialchars(trim($_POST["email"] ?? ""), ENT_QUOTES, "UTF-8");
$topic = htmlspecialchars(trim($_POST["topic"] ?? ""), ENT_QUOTES, "UTF-8");
$message = htmlspecialchars(trim($_POST["message"] ?? ""), ENT_QUOTES, "UTF-8");

// JavaScript kapalı olsa bile sunucu tarafında tekrar kontrol et.
$errors = [];
if ($name === "" || $email === "" || $topic === "" || $message === "") {
    $errors[] = "Lütfen tüm alanları doldurun.";
}
if ($email !== "" && !filter_var($email, FILTER_VALIDATE_EMAIL)) {
    $errors[] = "Geçerli bir e-posta adresi girin.";
}

function e($value) {
    return htmlspecialchars($value, ENT_QUOTES, "UTF-8");
}
?>
<!DOCTYPE html>
<html lang="tr">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>NOVA | Form Sonucu</title>
    <style>
        * { box-sizing: border-box; }
        body { margin: 0; min-height: 100vh; display: grid; place-items: center; padding: 24px; background: #070a18; color: #f4f4ff; font-family: Arial, sans-serif; }
        .result { width: min(650px, 100%); padding: 34px; border: 1px solid #34415f; border-radius: 18px; background: #101832; box-shadow: 0 20px 70px #0008; }
        h1 { color: #80f2e7; } p { line-height: 1.7; color: #c5cde0; overflow-wrap: anywhere; }
        .item { padding: 12px 0; border-bottom: 1px solid #34415f; } strong { color: #80f2e7; }
        a { display: inline-block; margin-top: 22px; padding: 12px 18px; border-radius: 6px; background: #80f2e7; color: #071519; text-decoration: none; font-weight: bold; }
        .error { color: #ffaaaa; }
    </style>
</head>
<body>
<main class="result">
<?php if (!empty($errors)): ?>
    <h1>Formda bir sorun var</h1>
    <?php foreach ($errors as $error): ?><p class="error"><?php echo e($error); ?></p><?php endforeach; ?>
    <a href="index.html#iletisim">Forma geri dön</a>
<?php else: ?>
    <?php
    // Kayıtları metin dosyasına ekle. Dosya yoksa PHP oluşturur.
    $record = "Tarih: " . date("Y-m-d H:i:s") . " | Ad: " . $name . " | E-posta: " . $email . " | Konu: " . $topic . " | Mesaj: " . str_replace(["\r", "\n"], " ", $message) . PHP_EOL;
    file_put_contents(__DIR__ . "/kayitlar.txt", $record, FILE_APPEND | LOCK_EX);
    ?>
    <h1>Mesajın başarıyla alındı!</h1>
    <p>NOVA iletişim formunu kullandığın için teşekkür ederiz. Gönderdiğin bilgilerin özeti aşağıdadır.</p>
    <div class="item"><strong>Ad Soyad:</strong><p><?php echo $name; ?></p></div>
    <div class="item"><strong>E-posta:</strong><p><?php echo $email; ?></p></div>
    <div class="item"><strong>Konu:</strong><p><?php echo $topic; ?></p></div>
    <div class="item"><strong>Mesaj:</strong><p><?php echo nl2br($message); ?></p></div>
    <a href="index.html">Ana sayfaya dön</a>
<?php endif; ?>
</main>
</body>
</html>
