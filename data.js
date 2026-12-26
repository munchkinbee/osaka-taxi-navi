const VENUES=[
{id:"castle",name:"大阪城ホール",area:"大阪城公園・OBP",cap:16000,access:0,url:"https://www.osaka-johall.com/event/",capacityURL:"https://www.osaka-johall.com/seat/",policy:"https://www.osaka-johall.com/use/"},
{id:"festival",name:"フェスティバルホール",area:"中之島・肥後橋",cap:2700,access:3,url:"https://www.festivalhall.jp/events/",capacityURL:"https://www.festivalhall.jp/about/"},
{id:"dome",name:"京セラドーム大阪",area:"ドーム前・大正",cap:55000,access:0,url:"https://www.kyoceradome-osaka.jp/schedule/",capacityURL:"https://www.kyoceradome-osaka.jp/use_guide/arena/?lang=ja",policy:"https://www.kyoceradome-osaka.jp/rules/"},
{id:"orix",name:"オリックス劇場",area:"新町・四ツ橋",cap:2400,access:5,url:"https://www.orixtheater.jp/event/",capacityURL:"https://www.orixtheater.jp/information/"},
{id:"cube",name:"グランキューブ大阪",area:"中之島・堂島",cap:2754,access:8,url:"https://www.gco.co.jp/event/",capacityURL:"https://www.gco.co.jp/facilities/5f/",policy:"https://www.gco.co.jp/sitepolicy/"},
{id:"nhk",name:"NHK大阪ホール",area:"谷町四丁目",cap:1417,access:2,url:"https://nhk-osakahall.jp/event/",capacityURL:"https://www.nhk-osakahall.jp/seat_pc/"},
{id:"intex",name:"インテックス大阪",area:"南港・中ふ頭",cap:null,access:10,url:"https://www.intex-osaka.com/jp/event/",policy:"https://intex-osaka.com/jp/organizer/sitepolicy/"},
{id:"asue",name:"Asueアリーナ大阪",area:"朝潮橋",cap:10000,access:2,url:"https://www.yahataya-park.jp/osaka_arena/schedule/index.html",capacityURL:"https://www.yahataya-park.jp/osaka_arena/main/outline.html"}
];
const SEED=[];
const TYPES={concert:["音楽・ライブ",120,180],classical:["クラシック",90,150],theater:["演劇・落語",90,180],sports:["スポーツ",120,240],expo:["展示会",null,null],other:["その他",null,null]};
