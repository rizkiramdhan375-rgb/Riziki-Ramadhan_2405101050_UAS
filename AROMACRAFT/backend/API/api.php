<?php

require __DIR__ . '/config.php';
mysqli_report(MYSQLI_REPORT_ERROR | MYSQLI_REPORT_STRICT);
header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');

function out($data, $code = 200)
{
    http_response_code($code);
    echo json_encode($data, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
    exit;
}

function rows($db, $sql)
{
    return $db->query($sql)->fetch_all(MYSQLI_ASSOC);
}

function json_in($v, $default)
{
    $d = json_decode((string) $v, true);
    return is_array($d) ? $d : $default;
}

// Kolom yang tidak dikenal disimpan di kolom "extra" supaya tidak hilang
function extra_of($row, $known)
{
    $x = array_diff_key($row, array_flip($known));
    return $x ? json_encode($x, JSON_UNESCAPED_UNICODE) : null;
}

function merge_extra($row, $extra)
{
    $x = json_decode((string) $extra, true);
    return is_array($x) ? $row + $x : $row;
}

function load_all($db)
{
    $fams = array_column(rows($db, 'SELECT name FROM families ORDER BY ord'), 'name');

    $products = [];
    foreach (rows($db, 'SELECT * FROM products ORDER BY sort') as $r) {
        $p = [
            'id' => $r['id'], 'name' => $r['name'], 'fam' => $r['fam'], 'gen' => $r['gen'], 'conc' => $r['conc'],
            't' => $r['notes_t'], 'm' => $r['notes_m'], 'b' => $r['notes_b'],
            'price' => [30 => (int) $r['price_30'], 50 => (int) $r['price_50'], 100 => (int) $r['price_100']],
            'stock' => [30 => (int) $r['stock_30'], 50 => (int) $r['stock_50'], 100 => (int) $r['stock_100']],
            'active' => (bool) $r['active'],
            'desc' => (string) $r['descr'],
        ];
        if ($r['img'] !== null) {
            $p['img'] = $r['img'];
        }
        $products[] = merge_extra($p, $r['extra']);
    }

    $users = [];
    foreach (rows($db, 'SELECT * FROM users ORDER BY sort') as $r) {
        $users[] = merge_extra([
            'id' => $r['id'], 'name' => $r['name'], 'email' => $r['email'], 'phone' => $r['phone'],
            'pw' => $r['pw'], 'role' => $r['role'], 'active' => (bool) $r['active'],
            'addrs' => json_in($r['addrs'], []), 'main' => $r['main_addr'], 'cart' => json_in($r['cart'], []),
        ], $r['extra']);
    }

    $orders = [];
    foreach (rows($db, 'SELECT * FROM orders ORDER BY sort') as $r) {
        $orders[] = merge_extra([
            'id' => $r['id'], 'uid' => $r['user_id'], 'items' => json_in($r['items'], []),
            'sub' => (int) $r['sub'], 'ship' => (int) $r['ship'], 'pack' => (int) $r['pack'], 'total' => (int) $r['total'],
            'courier' => $r['courier'], 'addr' => (string) $r['addr'], 'status' => $r['status'],
            'method' => $r['method'], 'proof' => $r['proof'],
            'created' => (int) $r['created'], 'exp' => (int) $r['exp'],
            'paidAt' => $r['paid_at'] === null ? null : (int) $r['paid_at'],
            'resi' => $r['resi'], 'note' => (string) $r['note'],
        ], $r['extra']);
    }

    $hist = [];
    foreach (rows($db, 'SELECT * FROM stock_history ORDER BY sort') as $r) {
        $hist[] = ['t' => (int) $r['ts'], 'pid' => $r['pid'], 'size' => (int) $r['size'], 'd' => (int) $r['delta'], 'n' => $r['note']];
    }

    return ['fams' => $fams, 'P' => $products, 'users' => $users, 'orders' => $orders, 'hist' => $hist];
}

function save_all($db)
{
    $in = json_decode(file_get_contents('php://input'), true);
    if (!is_array($in) || !isset($in['P'], $in['users'], $in['orders'])) {
        throw new Exception('Data tidak valid');
    }

    $db->begin_transaction();
    try {
        foreach (['stock_history', 'orders', 'users', 'products', 'families'] as $t) {
            $db->query("DELETE FROM $t");
        }

        $st = $db->prepare('INSERT INTO families (name, ord) VALUES (?, ?)');
        foreach (array_values($in['fams'] ?? []) as $i => $name) {
            $st->bind_param('si', $name, $i);
            $st->execute();
        }

        $st = $db->prepare('INSERT INTO products (id,name,fam,gen,conc,notes_t,notes_m,notes_b,price_30,price_50,price_100,stock_30,stock_50,stock_100,active,descr,img,extra,sort) VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)');
        $known = ['id', 'name', 'fam', 'gen', 'conc', 't', 'm', 'b', 'price', 'stock', 'active', 'desc', 'img'];
        foreach (array_values($in['P']) as $i => $p) {
            $v = [
                (string) $p['id'], (string) ($p['name'] ?? ''), (string) ($p['fam'] ?? ''), (string) ($p['gen'] ?? ''), (string) ($p['conc'] ?? ''),
                (string) ($p['t'] ?? ''), (string) ($p['m'] ?? ''), (string) ($p['b'] ?? ''),
                (int) ($p['price'][30] ?? 0), (int) ($p['price'][50] ?? 0), (int) ($p['price'][100] ?? 0),
                (int) ($p['stock'][30] ?? 0), (int) ($p['stock'][50] ?? 0), (int) ($p['stock'][100] ?? 0),
                !empty($p['active']) ? 1 : 0, (string) ($p['desc'] ?? ''), $p['img'] ?? null, extra_of($p, $known), $i,
            ];
            $st->bind_param('ssssssssiiiiiiisssi', ...$v);
            $st->execute();
        }

        $st = $db->prepare('INSERT INTO users (id,name,email,phone,pw,role,active,main_addr,addrs,cart,extra,sort) VALUES (?,?,?,?,?,?,?,?,?,?,?,?)');
        $known = ['id', 'name', 'email', 'phone', 'pw', 'role', 'active', 'main', 'addrs', 'cart'];
        foreach (array_values($in['users']) as $i => $u) {
            $v = [
                (string) $u['id'], (string) ($u['name'] ?? ''), (string) ($u['email'] ?? ''), (string) ($u['phone'] ?? ''),
                (string) ($u['pw'] ?? ''), (string) ($u['role'] ?? 'user'), !empty($u['active']) ? 1 : 0,
                (string) ($u['main'] ?? ''), json_encode($u['addrs'] ?? [], JSON_UNESCAPED_UNICODE),
                json_encode($u['cart'] ?? [], JSON_UNESCAPED_UNICODE), extra_of($u, $known), $i,
            ];
            $st->bind_param('ssssssissssi', ...$v);
            $st->execute();
        }

        $st = $db->prepare('INSERT INTO orders (id,user_id,items,sub,ship,pack,total,courier,addr,status,method,proof,created,exp,paid_at,resi,note,extra,sort) VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)');
        $known = ['id', 'uid', 'items', 'sub', 'ship', 'pack', 'total', 'courier', 'addr', 'status', 'method', 'proof', 'created', 'exp', 'paidAt', 'resi', 'note'];
        foreach (array_values($in['orders']) as $i => $o) {
            $v = [
                (string) $o['id'], (string) ($o['uid'] ?? ''), json_encode($o['items'] ?? [], JSON_UNESCAPED_UNICODE),
                (int) ($o['sub'] ?? 0), (int) ($o['ship'] ?? 0), (int) ($o['pack'] ?? 0), (int) ($o['total'] ?? 0),
                (string) ($o['courier'] ?? ''), (string) ($o['addr'] ?? ''), (string) ($o['status'] ?? ''),
                (string) ($o['method'] ?? ''), (string) ($o['proof'] ?? ''),
                (int) ($o['created'] ?? 0), (int) ($o['exp'] ?? 0), isset($o['paidAt']) ? (int) $o['paidAt'] : null,
                (string) ($o['resi'] ?? ''), (string) ($o['note'] ?? ''), extra_of($o, $known), $i,
            ];
            $st->bind_param('sssiiiisssssiiisssi', ...$v);
            $st->execute();
        }

        $st = $db->prepare('INSERT INTO stock_history (ts,pid,size,delta,note,sort) VALUES (?,?,?,?,?,?)');
        foreach (array_values($in['hist'] ?? []) as $i => $h) {
            $v = [(int) ($h['t'] ?? 0), (string) ($h['pid'] ?? ''), (int) ($h['size'] ?? 0), (int) ($h['d'] ?? 0), (string) ($h['n'] ?? ''), $i];
            $st->bind_param('isiisi', ...$v);
            $st->execute();
        }

        $db->commit();
    } catch (Throwable $e) {
        $db->rollback();
        throw $e;
    }
    return ['ok' => true];
}

try {
    $db = new mysqli(DB_HOST, DB_USER, DB_PASS, DB_NAME);
    $db->set_charset('utf8mb4');
} catch (Throwable $e) {
    out(['ok' => false, 'error' => 'Koneksi database gagal: ' . $e->getMessage()], 500);
}

$action = $_GET['a'] ?? 'load';
try {
    if ($action === 'load') {
        out(load_all($db));
    }
    if ($action === 'save' && $_SERVER['REQUEST_METHOD'] === 'POST') {
        out(save_all($db));
    }
    out(['ok' => false, 'error' => 'Aksi tidak dikenal'], 400);
} catch (Throwable $e) {
    out(['ok' => false, 'error' => $e->getMessage()], 500);
}
