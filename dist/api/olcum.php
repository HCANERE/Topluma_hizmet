<?php
declare(strict_types=1);
// All measurement data, bank and panel verifier live outside the public root.
ini_set('display_errors','0');
header('Cache-Control: private, no-store');
header('Content-Type: application/json; charset=utf-8');
header('X-Content-Type-Options: nosniff');
header('X-Robots-Tag: noindex');
date_default_timezone_set('Europe/Istanbul');
function encode($x):string {return json_encode($x,JSON_UNESCAPED_UNICODE|JSON_THROW_ON_ERROR);}
function decode($x){return json_decode($x,true,24,JSON_THROW_ON_ERROR);}
function reply($data,$status=200){
    global $db;
    if(isset($db) && $db->inTransaction()){
        if($status===200)$db->commit(); else $db->rollBack();
    }
    http_response_code($status);echo encode($data);exit;
}
function check($ok,$msg='Geçersiz istek.',$status=422){
    if(!$ok)reply(['error'=>$msg],$status);
}
function query($sql,$args=[]){
    global $db;
    $q=$db->prepare($sql);$q->execute($args);return $q;
}
function stamp(){return date('Y-m-d\TH:i:s');}
const COURSE_IDS=['oltalama','baglanti-qr','hesap-koruma','iban-kiralama'];
function dbOpen($dir){
    global $db,$lock,$local;
    $dsn=getenv('TOD_DSN');
    $user=getenv('TOD_DB_USER')?:null;
    $password=getenv('TOD_DB_PASSWORD')?:null;
    $config=$dir.'/olcum-mariadb.txt';
    if(!$dsn && is_file($config)){
        // Only the local database is allowed in file-based hosting configuration.
        $lines=@file($config,FILE_IGNORE_NEW_LINES);
        check(is_array($lines)&&count($lines)===3&&preg_match('/^[a-zA-Z0-9_]{1,64}$/D',$lines[0])&&
            preg_match('/^[a-zA-Z0-9_]{1,64}$/D',$lines[1])&&$lines[2]!=='','Ölçüm ayarları geçersiz.',503);
        [$name,$user,$password]=$lines;
        $dsn="mysql:host=localhost;port=3306;dbname=$name;charset=utf8mb4";
    }
    check($local||$dsn||getenv('TOD_SQLITE')==='1'||is_file($dir.'/olcum-sqlite.enabled'),'Ölçüm veritabanı yapılandırılmadı.',503);
    $db=new PDO($dsn?:"sqlite:$dir/olcum.sqlite",$user,$password,
        [PDO::ATTR_ERRMODE=>PDO::ERRMODE_EXCEPTION,PDO::ATTR_DEFAULT_FETCH_MODE=>PDO::FETCH_ASSOC]);
    $mysql=$db->getAttribute(PDO::ATTR_DRIVER_NAME)==='mysql';
    $lock=$mysql?' FOR UPDATE':'';
    $suffix=$mysql?' ENGINE=InnoDB DEFAULT CHARSET=utf8mb4':'';
    if(!$mysql)$db->exec('PRAGMA busy_timeout=5000');
    $db->exec("CREATE TABLE IF NOT EXISTS tod_bank (rev INT PRIMARY KEY, doc TEXT NOT NULL)$suffix");
    $db->exec("CREATE TABLE IF NOT EXISTS tod_rooms (code VARCHAR(12) PRIMARY KEY, rev INT NOT NULL, label VARCHAR(100) NOT NULL)$suffix");
    $db->exec("CREATE TABLE IF NOT EXISTS tod_runs (token CHAR(64) PRIMARY KEY, code VARCHAR(18) UNIQUE NOT NULL, rev INT NOT NULL, doc TEXT NOT NULL)$suffix");
    if(!query('SELECT rev FROM tod_bank WHERE rev=1')->fetchColumn()){
        $seed=file_get_contents($dir.'/bank.json');
        check(count(decode($seed)['items'])===20,'Sorular hazırlanamadı.',503);
        query(($mysql?'INSERT IGNORE':'INSERT OR IGNORE').' INTO tod_bank VALUES (1,?)',[$seed]);
    }
    $db->beginTransaction();
    // Serialize short writes under SQLite before reading the current state.
    if(!$mysql)$db->exec('UPDATE tod_bank SET rev=rev WHERE rev=1');
}
function bank($rev){
    $row=query('SELECT doc FROM tod_bank WHERE rev=?',[$rev])->fetchColumn();
    check($row!==false);return decode($row);
}
function latest(){return (int)query('SELECT MAX(rev) FROM tod_bank')->fetchColumn();}
function sectionRows($s,$b,$phase){
    if($phase==='feedback')return array_map(fn($q)=>['title'=>$q[0],'choices'=>$q[1]],$b['feedback']);
    $start=$s['order'][$phase==='pre'?0:1]==='A'?0:10;
    return array_slice($b['items'],$start,10);
}
function orderFor($s,$phase){
    if($phase==='feedback')return [0,1,2,3];
    return $s['order'][$phase==='pre'?0:1]==='A'?[0,6,3,8,5,1,9,2,7,4]:[2,5,8,0,7,9,4,3,6,1];
}
function phaseOf($s){
    if(!isset($s['pre']['at']))return 'pre';
    if(empty($s['postStarted']) && empty($s['post']) && count($s['course'])<4)return 'course';
    if(!isset($s['post']['at']))return 'post';
    return isset($s['feedback']['at'])?'done':'feedback';
}
function result($s,$b,$p){
    if(!isset($s[$p]['at']))return null;
    $r=$s[$p];
    ksort($r['answers']);ksort($r['seconds']);
    if($p!=='feedback'){
        $r['topics']=array_fill(0,5,0);
        foreach(sectionRows($s,$b,$p) as $i=>$q)
            if($q['correct']===$r['answers'][$i])$r['topics'][$q['skill']]++;
        $r['score']=array_sum($r['topics'])*10;
    }
    return $r;
}
function nextQuestion($s,$b){
    $p=phaseOf($s);
    if(!in_array($p,['pre','post','feedback'],true))return null;
    $i=count($s[$p]['answers']??[]);
    $ix=orderFor($s,$p)[$i];$q=sectionRows($s,$b,$p)[$ix];
    return ['n'=>$i,'title'=>$q['title'],'choices'=>$q['choices'],'kind'=>$q['skill']??null,'media'=>$q['media']??'','description'=>$q['description']??''];
}
const TRACKABLE=["lesson:oltalama","lesson:baglanti-qr","lesson:hesap-koruma","lesson:burs-staj","lesson:oyun-hesabi","lesson:arkadas-kodu","lesson:sahte-alisveris","lesson:okul-kargo","lesson:cocuk-gizliligi","lesson:gorevli-taklidi","lesson:aile-sesi","lesson:banka-promosyon","lesson:iban-kiralama","lesson:beklenmeyen-havale","lesson:bagli-cihazlar","lesson:teknik-destek","lesson:yapay-ses","lesson:kanit-saklama","workshop:oltalama","workshop:baglanti-qr","workshop:hesap-koruma","workshop:burs-staj","workshop:oyun-hesabi","workshop:arkadas-kodu","workshop:sahte-alisveris","workshop:okul-kargo","workshop:cocuk-gizliligi","workshop:gorevli-taklidi","workshop:aile-sesi","workshop:banka-promosyon","workshop:iban-kiralama","workshop:beklenmeyen-havale","workshop:bagli-cihazlar","workshop:teknik-destek","workshop:yapay-ses","workshop:kanit-saklama","course:oltalama","course:baglanti-qr","course:hesap-koruma","course:iban-kiralama","video:video-tanitim","video:video-oltalama","video:video-teknik-destek","video:video-sahte-video","video:video-tanidik-ses","video:video-dogrulama-kodu","video:video-kargo-mesaji","video:video-gencler-ludo","video:video-ebeveynler-ludo","video:video-ileri-yas-ludo","video:video-park-qr","video:video-oyun-parasi","video:video-sahte-magaza","video:video-banka-arama","video:video-cocuk-bilgisi","training:inbox","training:link","training:audio","training:fast","training:profile","training:order","training:news","round:youth","round:parents","round:seniors","photo:photo","sound:sound","lab:lab","review:review","decision:decision","recovery:recovery"];
function publicView($s,$b){
    $view=array_intersect_key($s,array_flip(['code','rev','order','group','room','course','updated']));
    $view['phase']=phaseOf($s);
    if(isset($s['courseSeconds']))$view['courseSeconds']=(object)$s['courseSeconds'];
    $view['question']=nextQuestion($s,$b);
    $view['skills']=$b['skills'];
    foreach(['pre','post'] as $p){
        $r=result($s,$b,$p);
        if($r)$view[$p]=array_intersect_key($r,array_flip(['score','topics','at']));
    }
    if(isset($s['activities']))$view['activityOptIn']=true;
    // Completed post-test only. Never include the bank, answer indices or item keys.
    if(isset($s['post']['at'])){
        $view['review']=[];
        foreach(sectionRows($s,$b,'post') as $i=>$q){
            $choice=$s['post']['answers'][$i];
            if($choice!==$q['correct'])$view['review'][]=['title'=>$q['title'],'skill'=>$q['skill'],'pick'=>$q['choices'][$choice],'note'=>$q['reason']];
        }
    }
    return $view;
}
function mediaOptions(){
    $choices=['dogrulama-kodu.mp4','banka-arama-ludo-9x16.mp4','cocuk-bilgisi-ludo-9x16.mp4'];
    foreach(['01a','01c','02a','02f','03b','03d'] as $n)$choices[]='bakis-'.$n.'.jpg';
    foreach(['c9','f6','h4','m7','n2','p3','r1','s8'] as $n)$choices[]='duy-'.$n.'.mp3';
    return array_values(array_filter($choices,fn($name)=>is_file(dirname(__DIR__).'/media/'.$name)));
}
function admin($in){
    $rev=$in['rev']??latest();
    check(is_int($rev));
    $b=bank($rev);
    if($in['action']==='edit'){
        check($rev===latest(),'Yeni sürümü açıp tekrar deneyin.',409);
        $i=$in['index']??-1;
        check(is_int($i)&&isset($b['items'][$i]));
        $item=&$b['items'][$i];
        $edit=$in['edit']??[];
        foreach(['title','reason'] as $key){
            check(is_string($edit[$key]??null)&&trim($edit[$key])!==''&&strlen($edit[$key])<=1200);
            $item[$key]=trim($edit[$key]);
        }
        check(is_array($edit['choices']??null)&&count($edit['choices'])===3);
        $choices=[];
        foreach($edit['choices'] as $c){
            check(is_string($c)&&trim($c)!==''&&strlen($c)<=500);$choices[]=trim($c);
        }
        $choices[]='Emin değilim';
        check(count(array_unique($choices))===4&&in_array($edit['correct']??null,[0,1,2],true));
        check(in_array($edit['level']??null,['Temel','Orta','İleri'],true));
        check(in_array($edit['audience']??null,['Herkes','Gençler','Ebeveynler','60+'],true));
        foreach(['level','audience','correct'] as $key)$item[$key]=$edit[$key];
        $item['choices']=$choices;
        $media=$edit['media']??'';
        check($media===''||in_array($media,mediaOptions(),true));
        $description=$edit['description']??'';
        check(is_string($description)&&strlen($description)<=1500&&(!$media||trim($description)!==''),'Medya için metin karşılığı ekleyin.');
        $item['media']=$media;$item['description']=$media?trim($description):'';
        check(strlen(encode($b))<64000);
        $rev++;query('INSERT INTO tod_bank VALUES (?,?)',[$rev,encode($b)]);
    }
    if($in['action']==='room'){
        $label=$in['label']??null;
        check(is_string($label)&&trim($label)!==''&&strlen($label)<=90);
        query('INSERT INTO tod_rooms VALUES (?,?,?)',[strtoupper(bin2hex(random_bytes(5))),$rev,trim($label)]);
    }
    $b['mediaOptions']=mediaOptions();
    $b['rooms']=query('SELECT code,label FROM tod_rooms WHERE rev=? ORDER BY label',[$rev])->fetchAll();
    $b['versions']=array_map('intval',query('SELECT rev FROM tod_bank ORDER BY rev DESC')->fetchAll(PDO::FETCH_COLUMN));
    $b['version']='site-'.$rev;$b['count']=10;$b['invalid']=0;$b['at']=stamp();
    foreach(['SAHA','PILOT','TEST'] as $g)$b['data'][$g]=[
        'sessions'=>[],'runs'=>[],'issues'=>['version'=>0,'route'=>0,'early'=>0,'duplicate'=>0,'incomplete'=>0],
        'raw'=>['pre'=>0,'post'=>0,'feedback'=>0]];
    foreach(query('SELECT doc FROM tod_runs WHERE rev=?',[$rev]) as $row){
        $s=decode($row['doc']);$group=$s['group'];
        $v=array_intersect_key($s,array_flip(['age','device','order','room','updated','started']));
        $v['id']=$s['code'];$v['phase']=phaseOf($s);
        $v['progress']=count($s['course']);
        if(isset($s['activities']))$v['activities']=(object)$s['activities'];
        if(isset($s['courseSeconds']) && isset($s['pre']['at'])){
            $v['courseSeconds']=(object)$s['courseSeconds'];
            $v['completedLessons']=$s['course'];
        }
        foreach(['pre','post','feedback'] as $p){
            $v[$p]=result($s,$b,$p);
            if($v[$p])$b['data'][$group]['raw'][$p]++;
        }
        $v['waiting']=nextQuestion($s,$b)['n']??null;
        $v['timings']=[];$v['responses']=[];
        foreach(['pre','post','feedback'] as $p)foreach($s[$p]['seconds']??[] as $k=>$sec){
            $id=($p==='feedback'?'F':$s['order'][$p==='pre'?0:1]).($k+1);
            $v['timings'][$id]=$sec;
            $v['responses'][$id]=[$p,$s[$p]['answers'][$k]];
        }
        if($v['waiting']!==null&&$v['phase']!=='feedback')
            $v['question']=$s['order'][$v['phase']==='pre'?0:1].(orderFor($s,$v['phase'])[$v['waiting']]+1);
        $b['data'][$group]['runs'][]=$v;
        if($v['pre'])$b['data'][$group]['sessions'][]=$v;
    }
    reply(['books'=>[$b],'at'=>$b['at']]);
}
try{
    $dir=getenv('TOD_PRIVATE_DIR')?:dirname(__DIR__,2).'/sibertoplum-private';
    $host=$_SERVER['HTTP_HOST']??'';
    $local=PHP_SAPI==='cli-server'&&preg_match('/^127\.0\.0\.1:\d+$/D',$host);
    check(($_SERVER['REQUEST_METHOD']??'')==='POST','POST gerekli.',405);
    check(($_SERVER['HTTP_ORIGIN']??'')===($local?'http://':'https://').$host &&
        ($_SERVER['HTTP_X_TOD']??'')==='site' && (int)($_SERVER['CONTENT_LENGTH']??0)<=10000,'İstek reddedildi.',403);
    $in=json_decode(file_get_contents('php://input',false,null,0,10001),true,12);
    $action=$in['action']??null;
    if(in_array($action,['read','edit','room'],true)){
        $proof=$_SERVER['HTTP_X_TOD_PROOF']??'';
        $verifier=@file_get_contents($dir.'/olcum-site.bin',false,null,0,32);
        check($verifier&&preg_match('/^[a-f0-9]{64}$/D',$proof)&&hash_equals($verifier,hash('sha256',hex2bin($proof),true)),'Panel erişimi gerekli.',403);
        dbOpen($dir);admin($in);
    }
    check(in_array($action,['start','state','answer','lesson','lessonTime','beginPost','activity'],true));
    $token=$in['token']??null;
    check(is_string($token)&&preg_match('/^[a-f0-9]{64}$/D',$token),'Oturum gerekli.',403);
    $hash=hash('sha256',$token);
    dbOpen($dir);
    $raw=query("SELECT doc FROM tod_runs WHERE token=?$lock",[$hash])->fetchColumn();
    if(!$raw){
        check($action==='start','Oturum bulunamadı.',404);
        check(($in['consent']??false)===true,'Gönüllü katılım gereklidir.');
        $group=$in['group']??'';$room=$in['room']??'';
        check(in_array($group,['SAHA','PILOT','TEST'],true)&&is_string($room)&&preg_match('/^(?:[A-F0-9]{10})?$/D',$room));
        $rev=$room?(int)query('SELECT rev FROM tod_rooms WHERE code=?',[$room])->fetchColumn():latest();
        check($rev>0,'Sınıf kodunu kontrol edin.');
        $age=$in['age']??'';$device=$in['device']??'';
        check(in_array($age,['','15–25','26–59','60 ve üzeri'],true)&&in_array($device,['','Telefon','Tablet','Bilgisayar'],true));
        $s=['code'=>strtoupper(bin2hex(random_bytes(6))),'order'=>random_int(0,1)?'AB':'BA','room'=>$room,'rev'=>$rev,
            'group'=>$group,'age'=>$age?:'Belirtilmedi','device'=>$device?:'Belirtilmedi','consent'=>'site-1',
            'course'=>[],'started'=>stamp(),'updated'=>stamp()];
        // Older sessions retain their original notice and have no timing data.
        if(($in['courseTiming']??false)===true){
            $s['consent']='site-2';
            $s['courseSeconds']=[];
        }
        if(($in['activityOptIn']??false)===true){
            $s['activities']=[];$s['consent']='site-3';
        }
        query('INSERT INTO tod_runs VALUES (?,?,?,?)',[$hash,$s['code'],$rev,encode($s)]);
    }else $s=decode($raw);
    $b=bank($s['rev']);
    $phase=phaseOf($s);
    // Record the transition separately. A skipped lesson never counts as completed.
    if($action==='activity'){
        check(isset($s['activities'])&&$phase==='course','Etkinlik kaydı kapalı.',409);
        $key=$in['key']??'';$sec=$in['seconds']??null;$done=$in['finished']??null;
        check(is_string($key)&&(in_array($key,TRACKABLE,true)||preg_match('/^video:video-yt-[a-zA-Z0-9_-]{11}$/D',$key)));
        check(is_int($sec)&&$sec>=0&&$sec<=86400&&is_bool($done));
        check(isset($s['activities'][$key])||count($s['activities'])<150);
        $old=$s['activities'][$key]??['seconds'=>0,'finished'=>false,'first'=>stamp()];
        $s['activities'][$key]=['seconds'=>max($sec,$old['seconds']),'finished'=>$old['finished']||$done,'first'=>$old['first']];
        $s['updated']=stamp();
        query('UPDATE tod_runs SET doc=? WHERE token=?',[encode($s),$hash]);
        reply(['saved'=>true]);
    }
    if($action==='beginPost'){
        check(isset($s['pre']['at']),'Önce ön testi tamamlayın.',409);
        if($phase!=='course')reply(publicView($s,$b));
        $s['postStarted']=stamp();
    }
    if($action==='answer'){
        $p=$in['phase']??null;$n=$in['n']??null;$v=$in['value']??null;$t=$in['seconds']??null;
        check(in_array($p,['pre','post','feedback'],true)&&is_int($n)&&is_int($v)&&is_int($t)&&$t>=0&&$t<=86400);
        $ix=orderFor($s,$p)[$n]??null;
        check($ix!==null && isset(sectionRows($s,$b,$p)[$ix]['choices'][$v]));
        if(isset($s[$p]['answers'][$ix])){
            check($s[$p]['answers'][$ix]===$v,'Bu soru daha önce yanıtlandı.',409);
            reply(publicView($s,$b));
        }
        check(($phase===$p || ($phase==='course' && $p==='post')) && count($s[$p]['answers']??[])===$n,'Adım sırası değişti.',409);
        $s[$p]['answers'][$ix]=$v;$s[$p]['seconds'][$ix]=$t;
        if(count($s[$p]['answers'])===count(orderFor($s,$p)))$s[$p]['at']=stamp();
    }
    if($action==='lessonTime'){
        $id=$in['id']??'';$seconds=$in['seconds']??null;
        check(in_array($id,COURSE_IDS,true)&&is_int($seconds)&&$seconds>=0&&$seconds<=86400);
        check(isset($s['courseSeconds'])&&$phase==='course'&&!in_array($id,$s['course'],true),'Süre kaydı kapalı.',409);
        // Cumulative checkpoints are safe to replay after an interrupted response.
        if(($s['courseSeconds'][$id]??-1)>=$seconds)reply(publicView($s,$b));
        $s['courseSeconds'][$id]=$seconds;
    }
    if($action==='lesson'){
        $id=$in['id']??'';
        check(in_array($id,COURSE_IDS,true));
        check($phase==='course'||in_array($id,$s['course'],true),'Önce ön testi tamamlayın.',409);
        if(!in_array($id,$s['course'],true))$s['course'][]=$id;
    }
    if(in_array($action,['answer','lessonTime','lesson','beginPost'],true)){
        $s['updated']=stamp();
        query('UPDATE tod_runs SET doc=? WHERE token=?',[encode($s),$hash]);
    }
    reply(publicView($s,$b));
}catch(Throwable $err){
    reply(['error'=>'Ölçüm hizmetine ulaşılamıyor. Lütfen tekrar deneyin.'],503);
}
