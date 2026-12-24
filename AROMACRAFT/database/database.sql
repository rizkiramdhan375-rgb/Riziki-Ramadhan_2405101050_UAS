

CREATE DATABASE IF NOT EXISTS aromacraft CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE aromacraft;

DROP TABLE IF EXISTS stock_history;
DROP TABLE IF EXISTS orders;
DROP TABLE IF EXISTS users;
DROP TABLE IF EXISTS products;
DROP TABLE IF EXISTS families;


CREATE TABLE families (
    name VARCHAR(60) NOT NULL PRIMARY KEY,
    ord  INT NOT NULL DEFAULT 0
) ENGINE=InnoDB;


CREATE TABLE products (
    id        VARCHAR(30) NOT NULL PRIMARY KEY,
    name      VARCHAR(120) NOT NULL,
    fam       VARCHAR(60) NOT NULL,
    gen       VARCHAR(20) NOT NULL,
    conc      VARCHAR(20) NOT NULL,
    notes_t   VARCHAR(255) NOT NULL DEFAULT '',
    notes_m   VARCHAR(255) NOT NULL DEFAULT '',
    notes_b   VARCHAR(255) NOT NULL DEFAULT '',
    price_30  INT NOT NULL DEFAULT 0,
    price_50  INT NOT NULL DEFAULT 0,
    price_100 INT NOT NULL DEFAULT 0,
    stock_30  INT NOT NULL DEFAULT 0,
    stock_50  INT NOT NULL DEFAULT 0,
    stock_100 INT NOT NULL DEFAULT 0,
    active    TINYINT(1) NOT NULL DEFAULT 1,
    descr     TEXT,
    img       MEDIUMTEXT NULL COMMENT 'NULL = foto bawaan images/<id>.jpg, kosong = tanpa foto',
    extra     TEXT NULL,
    sort      INT NOT NULL DEFAULT 0
) ENGINE=InnoDB;


CREATE TABLE users (
    id        VARCHAR(30) NOT NULL PRIMARY KEY,
    name      VARCHAR(120) NOT NULL,
    email     VARCHAR(150) NOT NULL UNIQUE,
    phone     VARCHAR(20) NOT NULL DEFAULT '',
    pw        VARCHAR(255) NOT NULL,
    role      VARCHAR(10) NOT NULL DEFAULT 'user',
    active    TINYINT(1) NOT NULL DEFAULT 1,
    main_addr VARCHAR(30) NOT NULL DEFAULT '',
    addrs     MEDIUMTEXT,
    cart      MEDIUMTEXT,
    extra     TEXT NULL,
    sort      INT NOT NULL DEFAULT 0
) ENGINE=InnoDB;


CREATE TABLE orders (
    id       VARCHAR(40) NOT NULL PRIMARY KEY,
    user_id  VARCHAR(30) NOT NULL,
    items    MEDIUMTEXT,
    sub      INT NOT NULL DEFAULT 0,
    ship     INT NOT NULL DEFAULT 0,
    pack     INT NOT NULL DEFAULT 0,
    total    INT NOT NULL DEFAULT 0,
    courier  VARCHAR(60) NOT NULL DEFAULT '',
    addr     TEXT,
    status   VARCHAR(40) NOT NULL,
    method   VARCHAR(40) NOT NULL DEFAULT '',
    proof    VARCHAR(255) NOT NULL DEFAULT '',
    created  BIGINT NOT NULL,
    exp      BIGINT NOT NULL,
    paid_at  BIGINT NULL,
    resi     VARCHAR(60) NOT NULL DEFAULT '',
    note     TEXT,
    extra    TEXT NULL,
    sort     INT NOT NULL DEFAULT 0,
    INDEX (user_id),
    INDEX (status)
) ENGINE=InnoDB;


    id   INT AUTO_INCREMENT PRIMARY KEY,
    ts   BIGINT NOT NULL,
    pid  VARCHAR(30) NOT NULL,
    size INT NOT NULL,
    delta INT NOT NULL,
    note VARCHAR(255) NOT NULL DEFAULT '',
    sort INT NOT NULL DEFAULT 0
) ENGINE=InnoDB;


INSERT INTO families (name, ord) VALUES ('Woody',0),('Floral',1),('Citrus',2),('Custom Blend',3);

INSERT INTO products (id,name,fam,gen,conc,notes_t,notes_m,notes_b,price_30,price_50,price_100,stock_30,stock_50,stock_100,active,descr,sort) VALUES
('p1','Nocturne Oud','Woody','Pria','EDP','Bergamot, Kardamom','Cedar, Violet Leaf','Oud, Amber',189000,293000,473000,12,8,3,1,'Racikan EDP dengan karakter woody, cocok untuk pria. Dikemas aman untuk pengiriman cairan.',0),
('p2','Velvet Peony','Floral','Wanita','EDP','Pir, Lychee','Peony, Mawar','Musk, Vanilla',175000,271000,438000,15,10,6,1,'Racikan EDP dengan karakter floral, cocok untuk wanita. Dikemas aman untuk pengiriman cairan.',1),
('p3','Citrus Aurora','Citrus','Unisex','EDT','Jeruk Bali, Lemon','Neroli, Jahe','White Musk, Cedar',149000,231000,373000,20,14,9,1,'Racikan EDT dengan karakter citrus, cocok untuk unisex. Dikemas aman untuk pengiriman cairan.',2),
('p4','Sandal Reverie','Woody','Unisex','Parfum','Pink Pepper','Sandalwood, Iris','Tonka, Ambroxan',229000,355000,573000,7,5,2,1,'Racikan Parfum dengan karakter woody, cocok untuk unisex. Dikemas aman untuk pengiriman cairan.',3),
('p5','Jasmine Hour','Floral','Wanita','EDT','Mandarin','Jasmine, Melati','Cashmere Wood',159000,246000,398000,11,9,4,1,'Racikan EDT dengan karakter floral, cocok untuk wanita. Dikemas aman untuk pengiriman cairan.',4),
('p6','Yuzu Breeze','Citrus','Pria','EDT','Yuzu, Mint','Teh Hijau','Vetiver',139000,215000,348000,18,12,8,1,'Racikan EDT dengan karakter citrus, cocok untuk pria. Dikemas aman untuk pengiriman cairan.',5),
('p7','Teak and Tobacco','Woody','Pria','Parfum','Rum, Kayu Manis','Daun Tembakau','Teak, Kulit',249000,386000,623000,6,4,1,1,'Racikan Parfum dengan karakter woody, cocok untuk pria. Dikemas aman untuk pengiriman cairan.',6),
('p8','Rose Atelier','Floral','Unisex','EDP','Raspberry','Mawar Damask','Patchouli',185000,287000,463000,9,7,5,1,'Racikan EDP dengan karakter floral, cocok untuk unisex. Dikemas aman untuk pengiriman cairan.',7);

INSERT INTO users (id,name,email,phone,pw,role,active,main_addr,addrs,cart,sort) VALUES
('u0','Admin AromaCraft','admin@aromacraft.id','081200000000','admin123','admin',1,'','[]','[]',0),
('u1','Rizky Pembeli','rizky@mail.com','081377778888','rizky123','user',1,'a1','[{"id":"a1","label":"Rumah","text":"Jl. Melati No. 5, Madiun, Jawa Timur 63111"}]','[]',1);

INSERT INTO orders (id,user_id,items,sub,ship,pack,total,courier,addr,status,method,proof,created,exp,paid_at,resi,note,sort) VALUES
('s0','u1','[{"pid":"p1","name":"Nocturne Oud","size":50,"qty":1,"price":293000,"label":""}]',293000,15000,5000,313000,'J&T Express','Jl. Melati No. 5, Madiun, Jawa Timur 63111','Selesai','QRIS','bukti.jpg',(UNIX_TIMESTAMP()*1000-0*86400000-3600000),(UNIX_TIMESTAMP()*1000-0*86400000),(UNIX_TIMESTAMP()*1000-0*86400000-1800000),'JT000123456','',0),
('s1','u1','[{"pid":"p2","name":"Velvet Peony","size":30,"qty":2,"price":175000,"label":""}]',350000,15000,5000,370000,'J&T Express','Jl. Melati No. 5, Madiun, Jawa Timur 63111','Selesai','QRIS','bukti.jpg',(UNIX_TIMESTAMP()*1000-1*86400000-3600000),(UNIX_TIMESTAMP()*1000-1*86400000),(UNIX_TIMESTAMP()*1000-1*86400000-1800000),'JT001123456','',1),
('s2','u1','[{"pid":"p3","name":"Citrus Aurora","size":100,"qty":1,"price":373000,"label":""}]',373000,15000,5000,393000,'J&T Express','Jl. Melati No. 5, Madiun, Jawa Timur 63111','Selesai','QRIS','bukti.jpg',(UNIX_TIMESTAMP()*1000-2*86400000-3600000),(UNIX_TIMESTAMP()*1000-2*86400000),(UNIX_TIMESTAMP()*1000-2*86400000-1800000),'JT002123456','',2),
('s3','u1','[{"pid":"p6","name":"Yuzu Breeze","size":50,"qty":1,"price":215000,"label":""}]',215000,15000,5000,235000,'J&T Express','Jl. Melati No. 5, Madiun, Jawa Timur 63111','Selesai','QRIS','bukti.jpg',(UNIX_TIMESTAMP()*1000-4*86400000-3600000),(UNIX_TIMESTAMP()*1000-4*86400000),(UNIX_TIMESTAMP()*1000-4*86400000-1800000),'JT003123456','',3),
('s4','u1','[{"pid":"p4","name":"Sandal Reverie","size":30,"qty":2,"price":229000,"label":""}]',458000,15000,5000,478000,'J&T Express','Jl. Melati No. 5, Madiun, Jawa Timur 63111','Selesai','QRIS','bukti.jpg',(UNIX_TIMESTAMP()*1000-6*86400000-3600000),(UNIX_TIMESTAMP()*1000-6*86400000),(UNIX_TIMESTAMP()*1000-6*86400000-1800000),'JT004123456','',4);
