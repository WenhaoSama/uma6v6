const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const cors = require('cors');

const app = express();
app.use(cors());
const server = http.createServer(app);
const io = new Server(server, { cors: { origin: '*' } });

const UMA_LIST = [
  { id: "u001", cid: "1001", base: "special_week", name: "特別週 (原版)", role: "差行", img: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1001_100101.png", fallback: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1001_100101.png" },
  { id: "u002", cid: "1001", base: "special_week", name: "特別週 (泳裝)", role: "差行", img: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1001_100102.png", fallback: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1001_100101.png" },
  { id: "u003", cid: "1001", base: "special_week", name: "特別週 (總大將)", role: "差行", img: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1001_100103.png", fallback: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1001_100101.png" },
  { id: "u004", cid: "1002", base: "silence_suzuka", name: "無聲鈴鹿 (原版)", role: "逃馬", img: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1002_100201.png", fallback: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1002_100201.png" },
  { id: "u005", cid: "1002", base: "silence_suzuka", name: "無聲鈴鹿 (泳裝)", role: "逃馬", img: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1002_100202.png", fallback: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1002_100201.png" },
  { id: "u006", cid: "1003", base: "tokai_teio", name: "東海帝王 (原版)", role: "先行", img: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1003_100301.png", fallback: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1003_100301.png" },
  { id: "u007", cid: "1003", base: "tokai_teio", name: "東海帝王 (新衣裝)", role: "先行", img: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1003_100302.png", fallback: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1003_100301.png" },
  { id: "u008", cid: "1003", base: "tokai_teio", name: "東海帝王 (紫羅蘭/舞會)", role: "先行", img: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1003_100303.png", fallback: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1003_100301.png" },
  { id: "u009", cid: "1004", base: "maruzensky", name: "丸善斯基 (原版)", role: "逃馬", img: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1004_100401.png", fallback: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1004_100401.png" },
  { id: "u010", cid: "1004", base: "maruzensky", name: "丸善斯基 (泳裝)", role: "逃馬", img: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1004_100402.png", fallback: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1004_100401.png" },
  { id: "u011", cid: "1004", base: "maruzensky", name: "丸善斯基 (正月)", role: "逃馬", img: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1004_100403.png", fallback: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1004_100401.png" },
  { id: "u012", cid: "1005", base: "fuji_kiseki", name: "富士奇石 (原版)", role: "先行", img: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1005_100501.png", fallback: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1005_100501.png" },
  { id: "u013", cid: "1005", base: "fuji_kiseki", name: "富士奇石 (舞會)", role: "先行", img: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1005_100502.png", fallback: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1005_100501.png" },
  { id: "u014", cid: "1005", base: "fuji_kiseki", name: "富士奇石 (紅白)", role: "先行", img: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1005_100503.png", fallback: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1005_100501.png" },
  { id: "u015", cid: "1006", base: "oguri_cap", name: "小栗帽 (原版)", role: "先行", img: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1006_100601.png", fallback: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1006_100601.png" },
  { id: "u016", cid: "1006", base: "oguri_cap", name: "小栗帽 (聖誕)", role: "先行", img: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1006_100602.png", fallback: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1006_100601.png" },
  { id: "u017", cid: "1006", base: "oguri_cap", name: "小栗帽 (灰姑娘)", role: "先行", img: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1006_100603.png", fallback: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1006_100601.png" },
  { id: "u018", cid: "1007", base: "gold_ship", name: "黃金船 (原版)", role: "追馬", img: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1007_100701.png", fallback: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1007_100701.png" },
  { id: "u019", cid: "1007", base: "gold_ship", name: "黃金船 (泳裝)", role: "追馬", img: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1007_100702.png", fallback: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1007_100701.png" },
  { id: "u020", cid: "1007", base: "gold_ship", name: "黃金船 (凱旋門)", role: "追馬", img: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1007_100703.png", fallback: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1007_100701.png" },
  { id: "u021", cid: "1008", base: "vodka", name: "伏特加 (原版)", role: "差行", img: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1008_100801.png", fallback: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1008_100801.png" },
  { id: "u022", cid: "1008", base: "vodka", name: "伏特加 (聖誕)", role: "差行", img: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1008_100802.png", fallback: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1008_100801.png" },
  { id: "u023", cid: "1009", base: "daiwa_scarlet", name: "大和赤驥 (原版)", role: "先行", img: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1009_100901.png", fallback: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1009_100901.png" },
  { id: "u024", cid: "1009", base: "daiwa_scarlet", name: "大和赤驥 (聖誕)", role: "先行", img: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1009_100902.png", fallback: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1009_100901.png" },
  { id: "u025", cid: "1010", base: "taiki_shuttle", name: "大樹快車 (原版)", role: "先行", img: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1010_101001.png", fallback: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1010_101001.png" },
  { id: "u026", cid: "1010", base: "taiki_shuttle", name: "大樹快車 (露營)", role: "先行", img: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1010_101002.png", fallback: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1010_101001.png" },
  { id: "u027", cid: "1011", base: "grass_wonder", name: "草上飛 (原版)", role: "差行", img: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1011_101101.png", fallback: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1011_101101.png" },
  { id: "u028", cid: "1011", base: "grass_wonder", name: "草上飛 (治癒)", role: "差行", img: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1011_101102.png", fallback: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1011_101101.png" },
  { id: "u029", cid: "1012", base: "hishi_amazon", name: "菱亞馬遜 (原版)", role: "追馬", img: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1012_101201.png", fallback: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1012_101201.png" },
  { id: "u030", cid: "1012", base: "hishi_amazon", name: "菱亞馬遜 (婚紗)", role: "追馬", img: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1012_101202.png", fallback: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1012_101201.png" },
  { id: "u031", cid: "1013", base: "mejiro_mcqueen", name: "目白麥昆 (原版)", role: "先行", img: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1013_101301.png", fallback: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1013_101301.png" },
  { id: "u032", cid: "1013", base: "mejiro_mcqueen", name: "目白麥昆 (新衣裝)", role: "先行", img: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1013_101302.png", fallback: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1013_101301.png" },
  { id: "u033", cid: "1013", base: "mejiro_mcqueen", name: "目白麥昆 (泳裝)", role: "先行", img: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1013_101303.png", fallback: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1013_101301.png" },
  { id: "u034", cid: "1014", base: "el_condor_pasa", name: "神鷹 (原版)", role: "先行", img: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1014_101401.png", fallback: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1014_101401.png" },
  { id: "u035", cid: "1014", base: "el_condor_pasa", name: "神鷹 (蒙面/新衣裝)", role: "先行", img: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1014_101402.png", fallback: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1014_101401.png" },
  { id: "u036", cid: "1015", base: "tm_opera_o", name: "好歌劇 (原版)", role: "先行", img: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1015_101501.png", fallback: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1015_101501.png" },
  { id: "u037", cid: "1015", base: "tm_opera_o", name: "好歌劇 (正月)", role: "先行", img: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1015_101502.png", fallback: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1015_101501.png" },
  { id: "u038", cid: "1016", base: "narita_brian", name: "成田白仁 (原版)", role: "先行", img: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1016_101601.png", fallback: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1016_101601.png" },
  { id: "u039", cid: "1016", base: "narita_brian", name: "成田白仁 (餓狼/新衣裝)", role: "先行", img: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1016_101602.png", fallback: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1016_101601.png" },
  { id: "u040", cid: "1017", base: "symboli_rudolf", name: "魯道夫象徵 (原版)", role: "差行", img: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1017_101701.png", fallback: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1017_101701.png" },
  { id: "u041", cid: "1017", base: "symboli_rudolf", name: "魯道夫象徵 (秋裝)", role: "差行", img: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1017_101702.png", fallback: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1017_101701.png" },
  { id: "u042", cid: "1018", base: "air_groove", name: "氣槽 (原版)", role: "先行", img: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1018_101801.png", fallback: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1018_101801.png" },
  { id: "u043", cid: "1018", base: "air_groove", name: "氣槽 (婚紗)", role: "先行", img: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1018_101802.png", fallback: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1018_101801.png" },
  { id: "u044", cid: "1019", base: "agnes_digital", name: "愛麗數碼 (原版)", role: "差行", img: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1019_101901.png", fallback: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1019_101901.png" },
  { id: "u045", cid: "1019", base: "agnes_digital", name: "愛麗數碼 (萬聖)", role: "差行", img: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1019_101902.png", fallback: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1019_101901.png" },
  { id: "u046", cid: "1020", base: "seiun_sky", name: "青雲天空 (原版)", role: "逃馬", img: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1020_102001.png", fallback: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1020_102001.png" },
  { id: "u047", cid: "1020", base: "seiun_sky", name: "青雲天空 (舞會)", role: "逃馬", img: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1020_102002.png", fallback: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1020_102001.png" },
  { id: "u048", cid: "1021", base: "tamamo_cross", name: "玉藻十字 (原版)", role: "追馬", img: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1021_102101.png", fallback: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1021_102101.png" },
  { id: "u049", cid: "1021", base: "tamamo_cross", name: "玉藻十字 (秋裝)", role: "追馬", img: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1021_102102.png", fallback: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1021_102101.png" },
  { id: "u050", cid: "1022", base: "fine_motion", name: "美妙姿勢 (原版)", role: "先行", img: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1022_102201.png", fallback: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1022_102201.png" },
  { id: "u051", cid: "1022", base: "fine_motion", name: "美妙姿勢 (婚紗)", role: "先行", img: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1022_102202.png", fallback: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1022_102201.png" },
  { id: "u052", cid: "1023", base: "biwa_hayahide", name: "琵琶晨光 (原版)", role: "先行", img: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1023_102301.png", fallback: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1023_102301.png" },
  { id: "u053", cid: "1023", base: "biwa_hayahide", name: "琵琶晨光 (聖誕)", role: "先行", img: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1023_102302.png", fallback: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1023_102301.png" },
  { id: "u054", cid: "1023", base: "biwa_hayahide", name: "琵琶晨光 (蒸汽龐克)", role: "先行", img: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1023_102303.png", fallback: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1023_102301.png" },
  { id: "u055", cid: "1024", base: "mayano_top_gun", name: "重砲 (原版)", role: "先行", img: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1024_102401.png", fallback: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1024_102401.png" },
  { id: "u056", cid: "1024", base: "mayano_top_gun", name: "重砲 (婚紗)", role: "先行", img: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1024_102402.png", fallback: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1024_102401.png" },
  { id: "u057", cid: "1024", base: "mayano_top_gun", name: "重砲 (萬聖)", role: "先行", img: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1024_102403.png", fallback: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1024_102401.png" },
  { id: "u058", cid: "1025", base: "manhattan_cafe", name: "曼城茶座 (原版)", role: "追馬", img: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1025_102501.png", fallback: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1025_102501.png" },
  { id: "u059", cid: "1025", base: "manhattan_cafe", name: "曼城茶座 (情人節)", role: "追馬", img: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1025_102502.png", fallback: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1025_102501.png" },
  { id: "u060", cid: "1026", base: "mihono_bourbon", name: "美浦波旁 (原版)", role: "逃馬", img: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1026_102601.png", fallback: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1026_102601.png" },
  { id: "u061", cid: "1026", base: "mihono_bourbon", name: "美浦波旁 (情人節)", role: "逃馬", img: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1026_102602.png", fallback: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1026_102601.png" },
  { id: "u062", cid: "1027", base: "mejiro_ryan", name: "目白賴恩 (原版)", role: "差行", img: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1027_102701.png", fallback: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1027_102701.png" },
  { id: "u063", cid: "1027", base: "mejiro_ryan", name: "目白賴恩 (情人節)", role: "差行", img: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1027_102702.png", fallback: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1027_102701.png" },
  { id: "u064", cid: "1028", base: "hishi_akebono", name: "菱曙 (原版)", role: "先行", img: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1028_102801.png", fallback: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1028_102801.png" },
  { id: "u065", cid: "1029", base: "yukino_bijin", name: "雪之美人 (原版)", role: "先行", img: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1029_102901.png", fallback: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1029_102901.png" },
  { id: "u066", cid: "1029", base: "yukino_bijin", name: "雪之美人 (情人節)", role: "先行", img: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1029_102902.png", fallback: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1029_102901.png" },
  { id: "u067", cid: "1030", base: "rice_shower", name: "米浴 (原版)", role: "先行", img: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1030_103001.png", fallback: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1030_103001.png" },
  { id: "u068", cid: "1030", base: "rice_shower", name: "米浴 (萬聖)", role: "先行", img: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1030_103002.png", fallback: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1030_103001.png" },
  { id: "u069", cid: "1031", base: "ines_fujin", name: "艾尼風神 (原版)", role: "逃馬", img: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1031_103101.png", fallback: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1031_103101.png" },
  { id: "u070", cid: "1031", base: "ines_fujin", name: "艾尼風神 (情人節)", role: "逃馬", img: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1031_103102.png", fallback: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1031_103101.png" },
  { id: "u071", cid: "1032", base: "agnes_tachyon", name: "愛麗速子 (原版)", role: "先行", img: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1032_103201.png", fallback: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1032_103201.png" },
  { id: "u072", cid: "1032", base: "agnes_tachyon", name: "愛麗速子 (泳裝)", role: "先行", img: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1032_103202.png", fallback: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1032_103201.png" },
  { id: "u073", cid: "1033", base: "admire_vega", name: "愛慕織姬 (原版)", role: "追馬", img: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1033_103301.png", fallback: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1033_103301.png" },
  { id: "u074", cid: "1033", base: "admire_vega", name: "愛慕織姬 (聖誕)", role: "追馬", img: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1033_103302.png", fallback: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1033_103301.png" },
  { id: "u075", cid: "1034", base: "inari_one", name: "稻荷一 (原版)", role: "追馬", img: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1034_103401.png", fallback: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1034_103401.png" },
  { id: "u076", cid: "1034", base: "inari_one", name: "稻荷一 (秋裝)", role: "追馬", img: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1034_103402.png", fallback: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1034_103401.png" },
  { id: "u077", cid: "1035", base: "winning_ticket", name: "勝利獎券 (原版)", role: "差行", img: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1035_103501.png", fallback: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1035_103501.png" },
  { id: "u078", cid: "1035", base: "winning_ticket", name: "勝利獎券 (蒸汽龐克)", role: "差行", img: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1035_103502.png", fallback: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1035_103501.png" },
  { id: "u079", cid: "1036", base: "air_shakur", name: "空中神宮 (原版)", role: "差行", img: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1036_103601.png", fallback: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1036_103601.png" },
  { id: "u080", cid: "1036", base: "air_shakur", name: "空中神宮 (萬聖)", role: "差行", img: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1036_103602.png", fallback: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1036_103601.png" },
  { id: "u081", cid: "1037", base: "eishin_flash", name: "榮進閃耀 (原版)", role: "差行", img: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1037_103701.png", fallback: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1037_103701.png" },
  { id: "u082", cid: "1037", base: "eishin_flash", name: "榮進閃耀 (情人節)", role: "差行", img: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1037_103702.png", fallback: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1037_103701.png" },
  { id: "u083", cid: "1037", base: "eishin_flash", name: "榮進閃耀 (泳裝)", role: "差行", img: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1037_103703.png", fallback: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1037_103701.png" },
  { id: "u084", cid: "1038", base: "curren_chan", name: "真機伶 (原版)", role: "先行", img: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1038_103801.png", fallback: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1038_103801.png" },
  { id: "u085", cid: "1038", base: "curren_chan", name: "真機伶 (婚紗)", role: "先行", img: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1038_103802.png", fallback: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1038_103801.png" },
  { id: "u086", cid: "1039", base: "kawakami_princess", name: "川上公主 (原版)", role: "差行", img: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1039_103901.png", fallback: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1039_103901.png" },
  { id: "u087", cid: "1039", base: "kawakami_princess", name: "川上公主 (秋裝)", role: "差行", img: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1039_103902.png", fallback: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1039_103901.png" },
  { id: "u088", cid: "1040", base: "gold_city", name: "黃金城市 (原版)", role: "差行", img: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1040_104001.png", fallback: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1040_104001.png" },
  { id: "u089", cid: "1040", base: "gold_city", name: "黃金城市 (秋裝)", role: "差行", img: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1040_104002.png", fallback: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1040_104001.png" },
  { id: "u090", cid: "1041", base: "sakura_bakushin_o", name: "櫻花進王 (原版)", role: "逃馬", img: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1041_104101.png", fallback: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1041_104101.png" },
  { id: "u091", cid: "1041", base: "sakura_bakushin_o", name: "櫻花進王 (運動會)", role: "逃馬", img: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1041_104102.png", fallback: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1041_104101.png" },
  { id: "u092", cid: "1042", base: "seeking_the_pearl", name: "採珠 (原版)", role: "先行", img: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1042_104201.png", fallback: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1042_104201.png" },
  { id: "u093", cid: "1042", base: "seeking_the_pearl", name: "採珠 (萬聖)", role: "先行", img: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1042_104202.png", fallback: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1042_104201.png" },
  { id: "u094", cid: "1043", base: "shinko_windy", name: "新光風 (原版)", role: "先行", img: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1043_104301.png", fallback: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1043_104301.png" },
  { id: "u095", cid: "1044", base: "sweep_tosho", name: "東商變革 (原版)", role: "追馬", img: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1044_104401.png", fallback: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1044_104401.png" },
  { id: "u096", cid: "1044", base: "sweep_tosho", name: "東商變革 (婚紗)", role: "追馬", img: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1044_104402.png", fallback: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1044_104401.png" },
  { id: "u097", cid: "1045", base: "super_creek", name: "超級小海灣 (原版)", role: "先行", img: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1045_104501.png", fallback: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1045_104501.png" },
  { id: "u098", cid: "1045", base: "super_creek", name: "超級小海灣 (萬聖)", role: "先行", img: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1045_104502.png", fallback: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1045_104501.png" },
  { id: "u099", cid: "1046", base: "smart_falcon", name: "醒目飛鷹 (原版)", role: "逃馬", img: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1046_104601.png", fallback: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1046_104601.png" },
  { id: "u100", cid: "1046", base: "smart_falcon", name: "醒目飛鷹 (黃昏)", role: "逃馬", img: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1046_104602.png", fallback: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1046_104601.png" },
  { id: "u101", cid: "1047", base: "zenno_rob_roy", name: "荒漠英雄 (原版)", role: "差行", img: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1047_104701.png", fallback: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1047_104701.png" },
  { id: "u102", cid: "1047", base: "zenno_rob_roy", name: "荒漠英雄 (月夜)", role: "差行", img: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1047_104702.png", fallback: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1047_104701.png" },
  { id: "u103", cid: "1048", base: "tosen_jordan", name: "東瀛佐敦 (原版)", role: "先行", img: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1048_104801.png", fallback: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1048_104801.png" },
  { id: "u104", cid: "1048", base: "tosen_jordan", name: "東瀛佐敦 (泳裝)", role: "先行", img: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1048_104802.png", fallback: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1048_104801.png" },
  { id: "u105", cid: "1049", base: "nakayama_festa", name: "中山慶典 (原版)", role: "差行", img: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1049_104901.png", fallback: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1049_104901.png" },
  { id: "u106", cid: "1050", base: "narita_taishin", name: "成田大進 (原版)", role: "追馬", img: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1050_105001.png", fallback: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1050_105001.png" },
  { id: "u107", cid: "1050", base: "narita_taishin", name: "成田大進 (蒸汽龐克)", role: "追馬", img: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1050_105002.png", fallback: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1050_105001.png" },
  { id: "u108", cid: "1051", base: "nishino_flower", name: "西野花 (原版)", role: "先行", img: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1051_105101.png", fallback: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1051_105101.png" },
  { id: "u109", cid: "1051", base: "nishino_flower", name: "西野花 (婚紗)", role: "先行", img: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1051_105102.png", fallback: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1051_105101.png" },
  { id: "u110", cid: "1052", base: "haru_urara", name: "春烏菈菈 (原版)", role: "差行", img: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1052_105201.png", fallback: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1052_105201.png" },
  { id: "u111", cid: "1052", base: "haru_urara", name: "春烏菈菈 (正月)", role: "差行", img: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1052_105202.png", fallback: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1052_105201.png" },
  { id: "u112", cid: "1053", base: "bamboo_memory", name: "青竹回憶 (原版)", role: "差行", img: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1053_105301.png", fallback: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1053_105301.png" },
  { id: "u113", cid: "1053", base: "bamboo_memory", name: "青竹回憶 (泳裝)", role: "差行", img: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1053_105302.png", fallback: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1053_105301.png" },
  { id: "u114", cid: "1054", base: "biko_pegasus", name: "微光飛駒 (原版)", role: "先行", img: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1054_105401.png", fallback: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1054_105401.png" },
  { id: "u115", cid: "1055", base: "marvelous_sunday", name: "美麗週日 (原版)", role: "差行", img: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1055_105501.png", fallback: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1055_105501.png" },
  { id: "u116", cid: "1056", base: "matikanefukukitaru", name: "待兼福來 (原版)", role: "差行", img: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1056_105601.png", fallback: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1056_105601.png" },
  { id: "u117", cid: "1056", base: "matikanefukukitaru", name: "待兼福來 (全裝甲)", role: "差行", img: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1056_105602.png", fallback: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1056_105601.png" },
  { id: "u118", cid: "1057", base: "mr_cb", name: "千明代表 (原版)", role: "追馬", img: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1057_105701.png", fallback: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1057_105701.png" },
  { id: "u119", cid: "1057", base: "mr_cb", name: "千明代表 (正月)", role: "追馬", img: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1057_105702.png", fallback: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1057_105701.png" },
  { id: "u120", cid: "1058", base: "meisho_doto", name: "名將怒濤 (原版)", role: "先行", img: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1058_105801.png", fallback: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1058_105801.png" },
  { id: "u121", cid: "1058", base: "meisho_doto", name: "名將怒濤 (萬聖)", role: "先行", img: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1058_105802.png", fallback: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1058_105801.png" },
  { id: "u122", cid: "1059", base: "mejiro_dober", name: "目白多伯 (原版)", role: "差行", img: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1059_105901.png", fallback: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1059_105901.png" },
  { id: "u123", cid: "1059", base: "mejiro_dober", name: "目白多伯 (露營)", role: "差行", img: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1059_105902.png", fallback: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1059_105901.png" },
  { id: "u124", cid: "1060", base: "nice_nature", name: "優秀素質 (原版)", role: "差行", img: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1060_106001.png", fallback: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1060_106001.png" },
  { id: "u125", cid: "1060", base: "nice_nature", name: "優秀素質 (啦啦隊)", role: "差行", img: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1060_106002.png", fallback: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1060_106001.png" },
  { id: "u126", cid: "1060", base: "nice_nature", name: "優秀素質 (正月)", role: "差行", img: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1060_106003.png", fallback: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1060_106001.png" },
  { id: "u127", cid: "1061", base: "king_halo", name: "帝王光輝 (原版)", role: "差行", img: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1061_106101.png", fallback: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1061_106101.png" },
  { id: "u128", cid: "1061", base: "king_halo", name: "帝王光輝 (啦啦隊)", role: "差行", img: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1061_106102.png", fallback: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1061_106101.png" },
  { id: "u129", cid: "1061", base: "king_halo", name: "帝王光輝 (婚紗)", role: "差行", img: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1061_106103.png", fallback: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1061_106101.png" },
  { id: "u130", cid: "1062", base: "matikanetannhauser", name: "待兼詩歌劇 (原版)", role: "差行", img: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1062_106201.png", fallback: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1062_106201.png" },
  { id: "u131", cid: "1062", base: "matikanetannhauser", name: "待兼詩歌劇 (運動會)", role: "差行", img: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1062_106202.png", fallback: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1062_106201.png" },
  { id: "u132", cid: "1063", base: "ikuno_dictus", name: "生野狄杜斯 (原版)", role: "差行", img: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1063_106301.png", fallback: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1063_106301.png" },
  { id: "u133", cid: "1064", base: "mejiro_palmer", name: "目白善信 (原版)", role: "逃馬", img: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1064_106401.png", fallback: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1064_106401.png" },
  { id: "u134", cid: "1064", base: "mejiro_palmer", name: "目白善信 (聖誕)", role: "逃馬", img: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1064_106402.png", fallback: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1064_106401.png" },
  { id: "u135", cid: "1065", base: "daitaku_helios", name: "大德太陽 (原版)", role: "先行", img: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1065_106501.png", fallback: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1065_106501.png" },
  { id: "u136", cid: "1065", base: "daitaku_helios", name: "大德太陽 (舞會)", role: "先行", img: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1065_106502.png", fallback: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1065_106501.png" },
  { id: "u137", cid: "1066", base: "twin_turbo", name: "雙渦輪 (原版)", role: "逃馬", img: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1066_106601.png", fallback: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1066_106601.png" },
  { id: "u138", cid: "1067", base: "satono_diamond", name: "里見光鑽 (原版)", role: "差行", img: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1067_106701.png", fallback: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1067_106701.png" },
  { id: "u139", cid: "1067", base: "satono_diamond", name: "里見光鑽 (正月)", role: "差行", img: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1067_106702.png", fallback: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1067_106701.png" },
  { id: "u140", cid: "1067", base: "satono_diamond", name: "里見光鑽 (凱旋門)", role: "差行", img: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1067_106703.png", fallback: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1067_106701.png" },
  { id: "u141", cid: "1068", base: "kitasan_black", name: "北部玄駒 (原版)", role: "逃馬", img: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1068_106801.png", fallback: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1068_106801.png" },
  { id: "u142", cid: "1068", base: "kitasan_black", name: "北部玄駒 (正月)", role: "逃馬", img: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1068_106802.png", fallback: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1068_106801.png" },
  { id: "u143", cid: "1068", base: "kitasan_black", name: "北部玄駒 (動畫新衣裝)", role: "逃馬", img: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1068_106803.png", fallback: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1068_106801.png" },
  { id: "u144", cid: "1069", base: "sakura_chiyono_o", name: "櫻花千代王 (原版)", role: "先行", img: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1069_106901.png", fallback: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1069_106901.png" },
  { id: "u145", cid: "1069", base: "sakura_chiyono_o", name: "櫻花千代王 (舞會)", role: "先行", img: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1069_106902.png", fallback: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1069_106901.png" },
  { id: "u146", cid: "1070", base: "sirius_symboli", name: "天狼星象徵 (原版)", role: "差行", img: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1070_107001.png", fallback: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1070_107001.png" },
  { id: "u147", cid: "1071", base: "mejiro_ardan", name: "目白阿爾丹 (原版)", role: "先行", img: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1071_107101.png", fallback: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1071_107101.png" },
  { id: "u148", cid: "1071", base: "mejiro_ardan", name: "目白阿爾丹 (舞會)", role: "先行", img: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1071_107102.png", fallback: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1071_107101.png" },
  { id: "u149", cid: "1072", base: "yaeno_muteki", name: "八重無敵 (原版)", role: "先行", img: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1072_107201.png", fallback: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1072_107201.png" },
  { id: "u150", cid: "1072", base: "yaeno_muteki", name: "八重無敵 (戰國)", role: "先行", img: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1072_107202.png", fallback: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1072_107201.png" },
  { id: "u151", cid: "1073", base: "tsurumaru_tsuyoshi", name: "鶴丸剛志 (原版)", role: "差行", img: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1073_107301.png", fallback: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1073_107301.png" },
  { id: "u152", cid: "1074", base: "mejiro_bright", name: "目白光明 (原版)", role: "追馬", img: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1074_107401.png", fallback: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1074_107401.png" },
  { id: "u153", cid: "1074", base: "mejiro_bright", name: "目白光明 (聖誕)", role: "追馬", img: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1074_107402.png", fallback: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1074_107401.png" },
  { id: "u154", cid: "1075", base: "daring_tact", name: "謀勇兼備 (原版)", role: "差行", img: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1075_107501.png", fallback: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1075_107501.png" },
  { id: "u155", cid: "1076", base: "sakura_laurel", name: "櫻花桂冠 (原版)", role: "差行", img: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1076_107601.png", fallback: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1076_107601.png" },
  { id: "u156", cid: "1077", base: "narita_top_road", name: "成田路 (原版)", role: "先行", img: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1077_107701.png", fallback: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1077_107701.png" },
  { id: "u157", cid: "1077", base: "narita_top_road", name: "成田路 (聖誕)", role: "先行", img: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1077_107702.png", fallback: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1077_107701.png" },
  { id: "u158", cid: "1078", base: "yamanin_zephyr", name: "山人西風 (原版)", role: "先行", img: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1078_107801.png", fallback: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1078_107801.png" },
  { id: "u159", cid: "1078", base: "yamanin_zephyr", name: "山人西風 (情人節)", role: "先行", img: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1078_107802.png", fallback: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1078_107801.png" },
  { id: "u160", cid: "1079", base: "furioso", name: "狂怒樂章 (原版)", role: "先行", img: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1079_107901.png", fallback: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1079_107901.png" },
  { id: "u161", cid: "1080", base: "transcend", name: "創升 (原版)", role: "逃馬", img: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1080_108001.png", fallback: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1080_108001.png" },
  { id: "u162", cid: "1081", base: "espoir_city", name: "希望之城 (原版)", role: "逃馬", img: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1081_108101.png", fallback: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1081_108101.png" },
  { id: "u163", cid: "1082", base: "north_flight", name: "北方飛翔 (原版)", role: "先行", img: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1082_108201.png", fallback: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1082_108201.png" },
  { id: "u164", cid: "1083", base: "symboli_kris_s", name: "克莉斯耶絲象徵 (原版)", role: "差行", img: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1083_108301.png", fallback: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1083_108301.png" },
  { id: "u165", cid: "1083", base: "symboli_kris_s", name: "克莉斯耶絲象徵 (萬聖)", role: "差行", img: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1083_108302.png", fallback: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1083_108301.png" },
  { id: "u166", cid: "1084", base: "tanino_gimlet", name: "谷野美酒 (原版)", role: "追馬", img: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1084_108401.png", fallback: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1084_108401.png" },
  { id: "u167", cid: "1084", base: "tanino_gimlet", name: "谷野美酒 (舞會)", role: "追馬", img: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1084_108402.png", fallback: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1084_108401.png" },
  { id: "u168", cid: "1085", base: "daiichi_ruby", name: "第一紅寶 (原版)", role: "差行", img: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1085_108501.png", fallback: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1085_108501.png" },
  { id: "u169", cid: "1085", base: "daiichi_ruby", name: "第一紅寶 (舞會)", role: "差行", img: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1085_108502.png", fallback: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1085_108501.png" },
  { id: "u170", cid: "1086", base: "mejiro_ramonu", name: "目白拉茉奴 (原版)", role: "先行", img: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1086_108601.png", fallback: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1086_108601.png" },
  { id: "u171", cid: "1086", base: "mejiro_ramonu", name: "目白拉茉奴 (婚紗)", role: "先行", img: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1086_108602.png", fallback: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1086_108601.png" },
  { id: "u172", cid: "1087", base: "aston_machan", name: "真弓快車 (原版)", role: "逃馬", img: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1087_108701.png", fallback: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1087_108701.png" },
  { id: "u173", cid: "1087", base: "aston_machan", name: "真弓快車 (情人節)", role: "逃馬", img: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1087_108702.png", fallback: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1087_108701.png" },
  { id: "u174", cid: "1088", base: "satono_crown", name: "里見皇冠 (原版)", role: "差行", img: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1088_108801.png", fallback: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1088_108801.png" },
  { id: "u175", cid: "1088", base: "satono_crown", name: "里見皇冠 (泳裝)", role: "差行", img: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1088_108802.png", fallback: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1088_108801.png" },
  { id: "u176", cid: "1089", base: "cheval_grand", name: "高尚駿逸 (原版)", role: "差行", img: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1089_108901.png", fallback: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1089_108901.png" },
  { id: "u177", cid: "1089", base: "cheval_grand", name: "高尚駿逸 (泳裝)", role: "差行", img: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1089_108902.png", fallback: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1089_108901.png" },
  { id: "u178", cid: "1090", base: "verxina", name: "極峰 (原版)", role: "先行", img: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1090_109001.png", fallback: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1090_109001.png" },
  { id: "u179", cid: "1091", base: "vivlos", name: "比布魯斯 (原版)", role: "差行", img: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1091_109101.png", fallback: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1091_109101.png" },
  { id: "u180", cid: "1091", base: "vivlos", name: "比布魯斯 (泳裝)", role: "差行", img: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1091_109102.png", fallback: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1091_109101.png" },
  { id: "u181", cid: "1092", base: "dantsu_flame", name: "烈焰快駒 (原版)", role: "先行", img: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1092_109201.png", fallback: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1092_109201.png" },
  { id: "u182", cid: "1093", base: "ks_miracle", name: "凱斯奇蹟 (原版)", role: "先行", img: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1093_109301.png", fallback: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1093_109301.png" },
  { id: "u183", cid: "1093", base: "ks_miracle", name: "凱斯奇蹟 (合唱團)", role: "先行", img: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1093_109302.png", fallback: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1093_109301.png" },
  { id: "u184", cid: "1094", base: "jungle_pocket", name: "森林寶穴 (原版)", role: "差行", img: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1094_109401.png", fallback: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1094_109401.png" },
  { id: "u185", cid: "1094", base: "jungle_pocket", name: "森林寶穴 (紅白)", role: "差行", img: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1094_109402.png", fallback: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1094_109401.png" },
  { id: "u186", cid: "1095", base: "believe", name: "信念 (原版)", role: "先行", img: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1095_109501.png", fallback: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1095_109501.png" },
  { id: "u187", cid: "1096", base: "no_reason", name: "莫名其妙 (原版)", role: "差行", img: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1096_109601.png", fallback: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1096_109601.png" },
  { id: "u188", cid: "1097", base: "still_in_love", name: "依然愛戀 (原版)", role: "差行", img: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1097_109701.png", fallback: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1097_109701.png" },
  { id: "u189", cid: "1098", base: "copano_rickey", name: "小林歷奇 (原版)", role: "逃馬", img: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1098_109801.png", fallback: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1098_109801.png" },
  { id: "u190", cid: "1098", base: "copano_rickey", name: "小林歷奇 (遊行)", role: "逃馬", img: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1098_109802.png", fallback: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1098_109801.png" },
  { id: "u191", cid: "1099", base: "hokko_tarumae", name: "北幸樽前 (原版)", role: "先行", img: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1099_109901.png", fallback: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1099_109901.png" },
  { id: "u192", cid: "1099", base: "hokko_tarumae", name: "北幸樽前 (泳裝)", role: "先行", img: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1099_109902.png", fallback: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1099_109901.png" },
  { id: "u193", cid: "1100", base: "wonder_acute", name: "奇銳駿 (原版)", role: "先行", img: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1100_110001.png", fallback: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1100_110001.png" },
  { id: "u194", cid: "1100", base: "wonder_acute", name: "奇銳駿 (溫泉)", role: "先行", img: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1100_110002.png", fallback: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1100_110001.png" },
  { id: "u195", cid: "1101", base: "samson_big", name: "大森遜 (原版)", role: "追馬", img: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1101_110101.png", fallback: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1101_110101.png" },
  { id: "u196", cid: "1102", base: "sounds_of_earth", name: "萬籟爭鳴 (原版)", role: "差行", img: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1102_110201.png", fallback: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1102_110201.png" },
  { id: "u197", cid: "1103", base: "royce_and_royce", name: "萊斯萊斯 (原版)", role: "先行", img: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1103_110301.png", fallback: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1103_110301.png" },
  { id: "u198", cid: "1104", base: "katsuragi_ace", name: "葛城王牌 (原版)", role: "逃馬", img: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1104_110401.png", fallback: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1104_110401.png" },
  { id: "u199", cid: "1104", base: "katsuragi_ace", name: "葛城王牌 (正月)", role: "逃馬", img: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1104_110402.png", fallback: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1104_110401.png" },
  { id: "u200", cid: "1105", base: "neo_universe", name: "新宇宙 (原版)", role: "差行", img: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1105_110501.png", fallback: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1105_110501.png" },
  { id: "u201", cid: "1105", base: "neo_universe", name: "新宇宙 (月昇)", role: "差行", img: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1105_110502.png", fallback: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1105_110501.png" },
  { id: "u202", cid: "1106", base: "hishi_miracle", name: "菱奇蹟 (原版)", role: "差行", img: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1106_110601.png", fallback: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1106_110601.png" },
  { id: "u203", cid: "1107", base: "tap_dance_city", name: "跳舞城 (原版)", role: "逃馬", img: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1107_110701.png", fallback: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1107_110701.png" },
  { id: "u204", cid: "1107", base: "tap_dance_city", name: "跳舞城 (舞會)", role: "逃馬", img: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1107_110702.png", fallback: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1107_110701.png" },
  { id: "u205", cid: "1108", base: "duramente", name: "大鳴大放 (原版)", role: "差行", img: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1108_110801.png", fallback: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1108_110801.png" },
  { id: "u206", cid: "1109", base: "rhein_kraft", name: "萊茵力量 (原版)", role: "先行", img: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1109_110901.png", fallback: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1109_110901.png" },
  { id: "u207", cid: "1109", base: "rhein_kraft", name: "萊茵力量 (主線)", role: "先行", img: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1109_110902.png", fallback: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1109_110901.png" },
  { id: "u208", cid: "1110", base: "cesario", name: "西沙里奧 (原版)", role: "差行", img: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1110_111001.png", fallback: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1110_111001.png" },
  { id: "u209", cid: "1110", base: "cesario", name: "西沙里奧 (婚紗)", role: "差行", img: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1110_111002.png", fallback: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1110_111001.png" },
  { id: "u210", cid: "1111", base: "air_messiah", name: "空中救世主 (原版)", role: "差行", img: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1111_111101.png", fallback: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1111_111101.png" },
  { id: "u211", cid: "1112", base: "daring_heart", name: "勇敢之心 (原版)", role: "先行", img: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1112_111201.png", fallback: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1112_111201.png" },
  { id: "u212", cid: "1113", base: "fusaichi_pandora", name: "美妙潘朵拉 (原版)", role: "差行", img: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1113_111301.png", fallback: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1113_111301.png" },
  { id: "u213", cid: "1114", base: "buena_vista", name: "迷人景致 (原版)", role: "差行", img: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1114_111401.png", fallback: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1114_111401.png" },
  { id: "u214", cid: "1115", base: "orfevre", name: "黃金巨匠 (原版)", role: "追馬", img: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1115_111501.png", fallback: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1115_111501.png" },
  { id: "u215", cid: "1116", base: "gentildonna", name: "貴婦人 (原版)", role: "先行", img: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1116_111601.png", fallback: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1116_111601.png" },
  { id: "u216", cid: "1117", base: "win_variation", name: "凱旋芭蕾 (原版)", role: "追馬", img: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1117_111701.png", fallback: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1117_111701.png" },
  { id: "u217", cid: "1118", base: "admire_groove", name: "愛慕律動 (原版)", role: "差行", img: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1118_111801.png", fallback: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1118_111801.png" },
  { id: "u218", cid: "1119", base: "dream_journey", name: "夢之旅 (原版)", role: "追馬", img: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1119_111901.png", fallback: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1119_111901.png" },
  { id: "u219", cid: "1119", base: "dream_journey", name: "夢之旅 (聖誕)", role: "追馬", img: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1119_111902.png", fallback: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1119_111901.png" },
  { id: "u220", cid: "1120", base: "calstone_light_o", name: "卡爾斯頓燈光 (原版)", role: "逃馬", img: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1120_112001.png", fallback: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1120_112001.png" },
  { id: "u221", cid: "1121", base: "durandal", name: "杜蘭達爾 (原版)", role: "追馬", img: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1121_112101.png", fallback: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1121_112101.png" },
  { id: "u222", cid: "1124", base: "bubble_gum_fellow", name: "泡泡糖夥伴 (原版)", role: "先行", img: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1124_112401.png", fallback: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1124_112401.png" },
  { id: "u223", cid: "1126", base: "sakura_chitose_o", name: "櫻花千歲王 (原版)", role: "差行", img: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1126_112601.png", fallback: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1126_112601.png" },
  { id: "u224", cid: "1127", base: "fenomeno", name: "超常駿驥 (原版)", role: "差行", img: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1127_112701.png", fallback: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1127_112701.png" },
  { id: "u225", cid: "1128", base: "blast_onepiece", name: "防爆裝束 (原版)", role: "差行", img: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1128_112801.png", fallback: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1128_112801.png" },
  { id: "u226", cid: "1129", base: "almond_eye", name: "杏目 (原版)", role: "先行", img: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1129_112901.png", fallback: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1129_112901.png" },
  { id: "u227", cid: "1130", base: "lucky_lilac", name: "旺紫丁 (原版)", role: "先行", img: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1130_113001.png", fallback: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1130_113001.png" },
  { id: "u228", cid: "1131", base: "gran_alegria", name: "放聲歡呼 (原版)", role: "差行", img: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1131_113101.png", fallback: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1131_113101.png" },
  { id: "u229", cid: "1132", base: "loves_only_you", name: "唯獨愛你 (原版)", role: "差行", img: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1132_113201.png", fallback: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1132_113201.png" },
  { id: "u230", cid: "1133", base: "chrono_genesis", name: "創世駒 (原版)", role: "差行", img: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1133_113301.png", fallback: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1133_113301.png" },
  { id: "u231", cid: "1134", base: "curren_bouquetdor", name: "機伶金花 (原版)", role: "先行", img: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1134_113401.png", fallback: "https://gametora.com/images/umamusume/characters/thumb/chara_stand_1134_113401.png" }
];
const UMA_BY_ID = new Map(UMA_LIST.map(u => [u.id, u]));

const SEQ = [
  // 第一輪 Ban（每隊 4 Ban，共 8 Ban）
  { t: 'blue', a: 'ban', s: 0 }, { t: 'red', a: 'ban', s: 0 },
  { t: 'blue', a: 'ban', s: 1 }, { t: 'red', a: 'ban', s: 1 },
  { t: 'blue', a: 'ban', s: 2 }, { t: 'red', a: 'ban', s: 2 },
  { t: 'blue', a: 'ban', s: 3 }, { t: 'red', a: 'ban', s: 3 },
  // 第一輪 Pick（每隊 3 Pick）
  { t: 'blue', a: 'pick', s: 0 }, { t: 'red', a: 'pick', s: 0 },
  { t: 'red', a: 'pick', s: 1 }, { t: 'blue', a: 'pick', s: 1 },
  { t: 'blue', a: 'pick', s: 2 }, { t: 'red', a: 'pick', s: 2 },
  // 第二輪 Ban（每隊再 4 Ban，累計每隊 8 Ban）
  { t: 'red', a: 'ban', s: 4 }, { t: 'blue', a: 'ban', s: 4 },
  { t: 'red', a: 'ban', s: 5 }, { t: 'blue', a: 'ban', s: 5 },
  { t: 'red', a: 'ban', s: 6 }, { t: 'blue', a: 'ban', s: 6 },
  { t: 'red', a: 'ban', s: 7 }, { t: 'blue', a: 'ban', s: 7 },
  // 第二輪 Pick（每隊再 3 Pick，累計每隊 6 Pick）
  { t: 'red', a: 'pick', s: 3 }, { t: 'blue', a: 'pick', s: 3 },
  { t: 'blue', a: 'pick', s: 4 }, { t: 'red', a: 'pick', s: 4 },
  { t: 'red', a: 'pick', s: 5 }, { t: 'blue', a: 'pick', s: 5 }
];

const TURN_DURATION_MS = 90_000;
const rooms = new Map();

function createGameState(gameNum) {
  return {
    gameNum,
    step: 0,
    usedIds: [],
    usedBases: [],
    matchBlue: [],
    matchRed: [],
    bans: { blue: Array(8).fill(null), red: Array(8).fill(null) },
    picks: { blue: Array(6).fill(null), red: Array(6).fill(null) },
  };
}

function createRoom(roomId) {
  return {
    roomId,
    variantLock: false,
    globalBlue: [],
    globalRed: [],
    game: createGameState(1),
    deadline: Date.now() + TURN_DURATION_MS,
    tokens: {
      blue: 'b-' + Math.random().toString(36).slice(2, 8),
      red: 'r-' + Math.random().toString(36).slice(2, 8),
    },
  };
}

function serializeRoom(room) {
  const cur = SEQ[room.game.step] || null;
  return {
    roomId: room.roomId,
    variantLock: room.variantLock,
    gameNum: room.game.gameNum,
    step: room.game.step,
    totalSteps: SEQ.length,
    currentTurn: cur ? cur.t : null,
    currentAction: cur ? cur.a : null,
    currentSlot: cur ? cur.s : null,
    finished: room.game.step >= SEQ.length,
    deadline: room.deadline,
    usedIds: room.game.usedIds,
    usedBases: room.game.usedBases,
    globalBlue: room.globalBlue,
    globalRed: room.globalRed,
    bans: room.game.bans,
    picks: room.game.picks,
  };
}

function isHeroLocked(room, hero) {
  const g = room.game;
  if (g.step >= SEQ.length) return true;
  const cur = SEQ[g.step];
  const key = room.variantLock ? hero.base : hero.id;
  if (g.usedIds.includes(hero.id)) return true;
  if (room.variantLock && g.usedBases.includes(hero.base)) return true;
  if (cur.a === 'pick') {
    if (cur.t === 'blue' && room.globalBlue.includes(key)) return true;
    if (cur.t === 'red' && room.globalRed.includes(key)) return true;
  }
  return false;
}

function applyAction(room, heroId) {
  const g = room.game;
  if (g.step >= SEQ.length) return false;
  const hero = UMA_BY_ID.get(heroId);
  if (!hero || isHeroLocked(room, hero)) return false;

  const cur = SEQ[g.step];
  const key = room.variantLock ? hero.base : hero.id;
  const entry = {
    id: hero.id,
    base: hero.base,
    name: hero.name,
    role: hero.role,
    img: hero.img,
    fallback: hero.fallback,
  };

  if (cur.a === 'ban') {
    g.bans[cur.t][cur.s] = entry;
  } else {
    g.picks[cur.t][cur.s] = entry;
    if (cur.t === 'blue') g.matchBlue.push(key);
    else g.matchRed.push(key);
  }

  g.usedIds.push(hero.id);
  g.usedBases.push(hero.base);
  g.step += 1;
  room.deadline = Date.now() + TURN_DURATION_MS;
  return true;
}

io.on('connection', (socket) => {
  let joinedRoomId = null;
  let myRole = 'spectator';

  socket.on('room:create', ({ roomId } = {}) => {
    const id = (roomId || Math.random().toString(36).slice(2, 7)).trim();
    if (!rooms.has(id)) rooms.set(id, createRoom(id));
    const room = rooms.get(id);
    socket.emit('room:created', {
      roomId: id,
      tokens: room.tokens,
    });
  });

  socket.on('room:join', ({ roomId, role, token }) => {
    const room = rooms.get(roomId);
    if (!room) return socket.emit('bp:error', '房間不存在');

    if (role === 'blue' && token === room.tokens.blue) myRole = 'blue';
    else if (role === 'red' && token === room.tokens.red) myRole = 'red';
    else myRole = 'spectator';

    joinedRoomId = roomId;
    socket.join(roomId);
    socket.emit('room:joined', { role: myRole, roomId });
    socket.emit('bp:state', serializeRoom(room));
  });

  socket.on('bp:toggleVariant', ({ checked }) => {
    const room = rooms.get(joinedRoomId);
    if (!room || myRole === 'spectator' || room.game.step > 0) return;
    room.variantLock = false;
    io.to(joinedRoomId).emit('bp:state', serializeRoom(room));
  });

  socket.on('bp:lock', ({ heroId }) => {
    const room = rooms.get(joinedRoomId);
    if (!room || room.game.step >= SEQ.length) return;
    const cur = SEQ[room.game.step];
    if (cur.t !== myRole) return;
    if (applyAction(room, heroId)) {
      io.to(joinedRoomId).emit('bp:state', serializeRoom(room));
    }
  });

  socket.on('bp:resetGame', () => {
    const room = rooms.get(joinedRoomId);
    if (!room || myRole === 'spectator') return;
    room.game = createGameState(room.game.gameNum);
    room.deadline = Date.now() + TURN_DURATION_MS;
    io.to(joinedRoomId).emit('bp:state', serializeRoom(room));
  });

  socket.on('bp:nextGlobal', () => {
    const room = rooms.get(joinedRoomId);
    if (!room || myRole === 'spectator') return;
    room.game.matchBlue.forEach(k => { if (!room.globalBlue.includes(k)) room.globalBlue.push(k); });
    room.game.matchRed.forEach(k => { if (!room.globalRed.includes(k)) room.globalRed.push(k); });
    room.game = createGameState(room.game.gameNum + 1);
    room.deadline = Date.now() + TURN_DURATION_MS;
    io.to(joinedRoomId).emit('bp:state', serializeRoom(room));
  });

  socket.on('bp:resetSeries', () => {
    const room = rooms.get(joinedRoomId);
    if (!room || myRole === 'spectator') return;
    room.globalBlue = [];
    room.globalRed = [];
    room.game = createGameState(1);
    room.deadline = Date.now() + TURN_DURATION_MS;
    io.to(joinedRoomId).emit('bp:state', serializeRoom(room));
  });
});

// 伺服器權威倒數：超時自動隨機補選未鎖定角色
setInterval(() => {
  const now = Date.now();
  for (const room of rooms.values()) {
    if (room.game.step >= SEQ.length) continue;
    if (now >= room.deadline) {
      const avail = UMA_LIST.filter(u => !isHeroLocked(room, u));
      if (avail.length > 0) {
        const pick = avail[Math.floor(Math.random() * avail.length)];
        applyAction(room, pick.id);
      } else {
        room.game.step += 1;
        room.deadline = now + TURN_DURATION_MS;
      }
      io.to(room.roomId).emit('bp:state', serializeRoom(room));
    }
  }
}, 500);

const PORT = process.env.PORT || 3001;
server.listen(PORT, () => console.log('Uma BP Server listening on :' + PORT));
