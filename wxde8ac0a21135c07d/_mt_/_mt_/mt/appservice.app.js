/*v0.5vv_20211229_syb_scopedata*/global.__wcc_version__='v0.5vv_20211229_syb_scopedata';global.__wcc_version_info__={"customComponents":true,"fixZeroRpx":true,"propValueDeepCopy":false};
var $gwxc
var $gaic={}
$gwx16=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
if(typeof global==='undefined'){if (typeof __GWX_GLOBAL__==='undefined')global={};else global=__GWX_GLOBAL__;}if(typeof __WXML_GLOBAL__ === 'undefined') {__WXML_GLOBAL__={};
}__WXML_GLOBAL__.modules = __WXML_GLOBAL__.modules || {};
if (typeof $gwx === 'function') $gwx('init', global);
var e_={}
if(typeof(global.entrys)==='undefined')global.entrys={};e_=global.entrys;
var d_={}
if(typeof(global.defines)==='undefined')global.defines={};d_=global.defines;
var f_={}
if(typeof(global.modules)==='undefined')global.modules={};f_=global.modules || {};
var p_={}
__WXML_GLOBAL__.ops_cached = __WXML_GLOBAL__.ops_cached || {}
__WXML_GLOBAL__.ops_set = __WXML_GLOBAL__.ops_set || {};
__WXML_GLOBAL__.ops_init = __WXML_GLOBAL__.ops_init || {};
var z=__WXML_GLOBAL__.ops_set.$gwx16 || [];
function gz$gwx16_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx16_1)return __WXML_GLOBAL__.ops_cached.$gwx16_1
__WXML_GLOBAL__.ops_cached.$gwx16_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'score-tpl'])
Z([[7],[3,'scoreArr']])
Z(z[1])
Z([3,'index'])
Z([[2,'==='],[[7],[3,'item']],[1,1]])
Z([3,'score-star-icon'])
Z([3,'https://p1.meituan.net/wxapp/d2424cf1c17dfe0194206f5670247b681138.png'])
Z([[2,'==='],[[7],[3,'item']],[1,2]])
Z(z[5])
Z([3,'https://p0.meituan.net/wxapp/f719afccda6d34ae9b716b1020a0c3341138.png'])
Z([[2,'==='],[[7],[3,'item']],[1,0]])
Z(z[5])
Z([3,'https://p0.meituan.net/wxapp/0c285c4ec3d18919ee1141e4f123fd7c1026.png'])
Z([3,'location-icon'])
Z([3,'icon'])
Z([3,'https://p0.meituan.net/wxapp/412d290f253b2caeb7710f325e5251a9906.png'])
Z([3,'yingye-icon'])
Z([3,'icon yingye-icon'])
Z([3,'https://p0.meituan.net/wxapp/10761a516da799a3e7f3d65eff2b55491701.png'])
Z([3,'baozhang-icon'])
Z(z[14])
Z([3,'https://p1.meituan.net/wxapp/061e4dbdee71a284d328c0401e55f89a1237.png'])
Z([3,'user-icon'])
Z(z[14])
Z([3,'https://p0.meituan.net/wxapp/f9bae21d31907684c78e5c6cfc0348471207.png'])
Z([3,'ic-phone-icon'])
Z(z[14])
Z([3,'https://p1.meituan.net/wxapp/f2dbd486058886a3a06a7f8f1be808eb1897.png'])
Z([3,'gray-phone-icon'])
Z(z[14])
Z([3,'https://p1.meituan.net/wxapp/63cc06db327647d4b937a20a1ed19f4a1061.png'])
Z([3,'down-arrow'])
Z([3,'icon arrow-icon'])
Z([3,'https://p1.meituan.net/wxapp/98740ed755eeba10f7427e8004bbdf33595.png'])
})(__WXML_GLOBAL__.ops_cached.$gwx16_1);return __WXML_GLOBAL__.ops_cached.$gwx16_1
}
__WXML_GLOBAL__.ops_set.$gwx16=z;
__WXML_GLOBAL__.ops_init.$gwx16=true;
var nv_require=function(){var nnm={"p_./mt/components/grouping-list/index.wxs":np_0,"p_./mt/components/mt-ktv-booking-shelf/index.wxs":np_1,"p_./mt/components/new-ktv-book/index.wxs":np_2,};var nom={};return function(n){if(n[0]==='p'&&n[1]==='_'&&f_[n.slice(2)])return f_[n.slice(2)];return function(){if(!nnm[n]) return undefined;try{if(!nom[n])nom[n]=nnm[n]();return nom[n];}catch(e){e.message=e.message.replace(/nv_/g,'');var tmp = e.stack.substring(0,e.stack.lastIndexOf(n));e.stack = tmp.substring(0,tmp.lastIndexOf('\n'));e.stack = e.stack.replace(/\snv_/g,' ');e.stack = $gstack(e.stack);e.stack += '\n    at ' + n.substring(2);console.error(e);}
}}}()
f_['./mt/components/grouping-list/index.wxml']={};
f_['./mt/components/grouping-list/index.wxml']['utils'] =f_['./mt/components/grouping-list/index.wxs'] || nv_require("p_./mt/components/grouping-list/index.wxs");
f_['./mt/components/grouping-list/index.wxml']['utils']();

f_['./mt/components/grouping-list/index.wxs'] = nv_require("p_./mt/components/grouping-list/index.wxs");
function np_0(){var nv_module={nv_exports:{}};var nv_getUrl = (function (nv_id,nv_shopId,nv_lyyuserid){var nv_url = '/gc/pages/deal/dealdetail/dealdetail?dealid\x3d' + nv_id + '\x26shopid\x3d' + nv_shopId + '\x26nsrc\x3d8';if (nv_lyyuserid){nv_url += '\x26lyyuserid\x3d' + nv_lyyuserid};return(nv_url)});nv_module.nv_exports.nv_getUrl = nv_getUrl;return nv_module.nv_exports;}

f_['./mt/components/mt-ktv-booking-shelf/index.wxml']={};
f_['./mt/components/mt-ktv-booking-shelf/index.wxml']['utils'] =f_['./mt/components/mt-ktv-booking-shelf/index.wxs'] || nv_require("p_./mt/components/mt-ktv-booking-shelf/index.wxs");
f_['./mt/components/mt-ktv-booking-shelf/index.wxml']['utils']();

f_['./mt/components/mt-ktv-booking-shelf/index.wxs'] = nv_require("p_./mt/components/mt-ktv-booking-shelf/index.wxs");
function np_1(){var nv_module={nv_exports:{}};var nv_addZero = (function (nv_num){if (nv_num < 10){return('0' + nv_num)};return(nv_num)});var nv_parseMtRichTextRoomComment = (function (nv_mtRichTextRoomComment){return(nv_JSON.nv_parse(nv_mtRichTextRoomComment) || [])});var nv_isNextDay = (function (nv_selectedDate,nv_periodPoint,nv_index){var nv_timeStamp = nv_periodPoint[((nt_0=(nv_index),null==nt_0?undefined:'number'=== typeof nt_0?nt_0:"nv_"+nt_0))].nv_timeStamp;var nv_bookingDate = nv_addZero(nv_getDate(nv_timeStamp).nv_getDate());var nv_commonFlag = (nv_selectedDate !== '' && nv_bookingDate !== nv_selectedDate);if (nv_index === 0){return(nv_commonFlag)};var nv_preTimeStamp = nv_periodPoint[((nt_1=(nv_index - 1),null==nt_1?undefined:'number'=== typeof nt_1?nt_1:"nv_"+nt_1))].nv_timeStamp;var nv_preBookingDate = nv_addZero(nv_getDate(nv_preTimeStamp).nv_getDate());return(nv_preBookingDate !== nv_bookingDate && nv_commonFlag)});nv_module.nv_exports.nv_parseMtRichTextRoomComment = nv_parseMtRichTextRoomComment;nv_module.nv_exports.nv_isNextDay = nv_isNextDay;return nv_module.nv_exports;}

f_['./mt/components/new-ktv-book/index.wxml']={};
f_['./mt/components/new-ktv-book/index.wxml']['utils'] =f_['./mt/components/new-ktv-book/index.wxs'] || nv_require("p_./mt/components/new-ktv-book/index.wxs");
f_['./mt/components/new-ktv-book/index.wxml']['utils']();

f_['./mt/components/new-ktv-book/index.wxs'] = nv_require("p_./mt/components/new-ktv-book/index.wxs");
function np_2(){var nv_module={nv_exports:{}};var nv_addZero = (function (nv_num){if (nv_num < 10){return("0" + nv_num)};return(nv_num)});var nv_parseMtRichTextRoomComment = (function (nv_mtRichTextRoomComment){return(nv_JSON.nv_parse(nv_mtRichTextRoomComment) || [])});var nv_isNextDay = (function (nv_selectedDate,nv_periodPoint,nv_index){var nv_timeStamp = nv_periodPoint[((nt_0=(nv_index),null==nt_0?undefined:'number'=== typeof nt_0?nt_0:"nv_"+nt_0))].nv_timeStamp;var nv_bookingDate = nv_addZero(nv_getDate(nv_timeStamp).nv_getDate());var nv_commonFlag = nv_selectedDate !== "" && nv_bookingDate !== nv_selectedDate;if (nv_index === 0){return(nv_commonFlag)};var nv_preTimeStamp = nv_periodPoint[((nt_1=(nv_index - 1),null==nt_1?undefined:'number'=== typeof nt_1?nt_1:"nv_"+nt_1))].nv_timeStamp;var nv_preBookingDate = nv_addZero(nv_getDate(nv_preTimeStamp).nv_getDate());return(nv_preBookingDate !== nv_bookingDate && nv_commonFlag)});var nv_stringify = (function (nv_obj){return(nv_JSON.nv_stringify(nv_obj))});nv_module.nv_exports.nv_parseMtRichTextRoomComment = nv_parseMtRichTextRoomComment;nv_module.nv_exports.nv_isNextDay = nv_isNextDay;nv_module.nv_exports.nv_stringify = nv_stringify;return nv_module.nv_exports;}

var x=['./mt/tpls/icon/icon.wxml'];d_[x[0]]={}
d_[x[0]]["score-tpl"]=function(e,s,r,gg){
var z=gz$gwx16_1()
var b=x[0]+':score-tpl'
r.wxVkey=b
gg.f=$gdc(f_["./mt/tpls/icon/icon.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,1,e,s,gg)){oB.wxVkey=1
var xC=_v()
_(oB,xC)
var oD=function(cF,fE,hG,gg){
var cI=_v()
_(hG,cI)
if(_oz(z,4,cF,fE,gg)){cI.wxVkey=1
var aL=_mz(z,'image',['class',5,'src',1],[],cF,fE,gg)
_(cI,aL)
}
var oJ=_v()
_(hG,oJ)
if(_oz(z,7,cF,fE,gg)){oJ.wxVkey=1
var tM=_mz(z,'image',['class',8,'src',1],[],cF,fE,gg)
_(oJ,tM)
}
var lK=_v()
_(hG,lK)
if(_oz(z,10,cF,fE,gg)){lK.wxVkey=1
var eN=_mz(z,'image',['class',11,'src',1],[],cF,fE,gg)
_(lK,eN)
}
cI.wxXCkey=1
cI.wxXCkey=3
oJ.wxXCkey=1
oJ.wxXCkey=3
lK.wxXCkey=1
lK.wxXCkey=3
return hG
}
xC.wxXCkey=4
_2z(z,2,oD,e,s,gg,xC,'item','index','index')
}
oB.wxXCkey=1
oB.wxXCkey=3
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["location-icon"]=function(e,s,r,gg){
var z=gz$gwx16_1()
var b=x[0]+':location-icon'
r.wxVkey=b
gg.f=$gdc(f_["./mt/tpls/icon/icon.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_mz(z,'image',['class',14,'src',1],[],e,s,gg)
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["yingye-icon"]=function(e,s,r,gg){
var z=gz$gwx16_1()
var b=x[0]+':yingye-icon'
r.wxVkey=b
gg.f=$gdc(f_["./mt/tpls/icon/icon.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_mz(z,'image',['class',17,'src',1],[],e,s,gg)
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["baozhang-icon"]=function(e,s,r,gg){
var z=gz$gwx16_1()
var b=x[0]+':baozhang-icon'
r.wxVkey=b
gg.f=$gdc(f_["./mt/tpls/icon/icon.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_mz(z,'image',['class',20,'src',1],[],e,s,gg)
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["user-icon"]=function(e,s,r,gg){
var z=gz$gwx16_1()
var b=x[0]+':user-icon'
r.wxVkey=b
gg.f=$gdc(f_["./mt/tpls/icon/icon.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_mz(z,'image',['class',23,'src',1],[],e,s,gg)
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["ic-phone-icon"]=function(e,s,r,gg){
var z=gz$gwx16_1()
var b=x[0]+':ic-phone-icon'
r.wxVkey=b
gg.f=$gdc(f_["./mt/tpls/icon/icon.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_mz(z,'image',['class',26,'src',1],[],e,s,gg)
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["gray-phone-icon"]=function(e,s,r,gg){
var z=gz$gwx16_1()
var b=x[0]+':gray-phone-icon'
r.wxVkey=b
gg.f=$gdc(f_["./mt/tpls/icon/icon.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_mz(z,'image',['class',29,'src',1],[],e,s,gg)
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["down-arrow"]=function(e,s,r,gg){
var z=gz$gwx16_1()
var b=x[0]+':down-arrow'
r.wxVkey=b
gg.f=$gdc(f_["./mt/tpls/icon/icon.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_mz(z,'image',['class',32,'src',1],[],e,s,gg)
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m0=function(e,s,r,gg){
var z=gz$gwx16_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx16";var main=e_[path].f
if (typeof global==="undefined")global={};global.f=$gdc(f_[path],"",1);
try{
main(env,{},root,global);
_tsd(root)
}catch(err){
console.log(err)
}
;g="";
return root;
}
}
}
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||true)$gwx16();	if (__vd_version_info__.delayedGwx) __wxAppCode__['mt/tpls/icon/icon.wxml'] = [$gwx16, './mt/tpls/icon/icon.wxml'];else __wxAppCode__['mt/tpls/icon/icon.wxml'] = $gwx16( './mt/tpls/icon/icon.wxml' );
	__wxCodeSpace__.batchAddCompiledScripts(function(R,D,Q,gdc){R["mt/components/grouping-list/index"]=D("mt/components/grouping-list/index",(require,exports,module)=>{function n(nv_require,nv_exports,nv_module){var nv_getUrl = (function (nv_id,nv_shopId,nv_lyyuserid){var nv_url = '/gc/pages/deal/dealdetail/dealdetail?dealid\x3d' + nv_id + '\x26shopid\x3d' + nv_shopId + '\x26nsrc\x3d8';if (nv_lyyuserid){nv_url += '\x26lyyuserid\x3d' + nv_lyyuserid};return(nv_url)});nv_module.nv_exports.nv_getUrl = nv_getUrl}const t={nv_exports:{}};n((function(n){n.startsWith("p_")&&(n="/"+n.slice(2)),n.endsWith(".wxs")&&(n=n.slice(0,n.length-4));const t=gdc(require(n),"nv_",2);return function(){return t}}),t.nv_exports,t),Object.assign(module,gdc(t,void 0,2));});R["mt/components/mt-ktv-booking-shelf/index"]=D("mt/components/mt-ktv-booking-shelf/index",(require,exports,module)=>{function n(nv_require,nv_exports,nv_module){var nv_addZero = (function (nv_num){if (nv_num < 10){return('0' + nv_num)};return(nv_num)});var nv_parseMtRichTextRoomComment = (function (nv_mtRichTextRoomComment){return(nv_JSON.nv_parse(nv_mtRichTextRoomComment) || [])});var nv_isNextDay = (function (nv_selectedDate,nv_periodPoint,nv_index){var nv_timeStamp = nv_periodPoint[((nt_0=(nv_index),null==nt_0?undefined:'number'=== typeof nt_0?nt_0:"nv_"+nt_0))].nv_timeStamp;var nv_bookingDate = nv_addZero(nv_getDate(nv_timeStamp).nv_getDate());var nv_commonFlag = (nv_selectedDate !== '' && nv_bookingDate !== nv_selectedDate);if (nv_index === 0){return(nv_commonFlag)};var nv_preTimeStamp = nv_periodPoint[((nt_1=(nv_index - 1),null==nt_1?undefined:'number'=== typeof nt_1?nt_1:"nv_"+nt_1))].nv_timeStamp;var nv_preBookingDate = nv_addZero(nv_getDate(nv_preTimeStamp).nv_getDate());return(nv_preBookingDate !== nv_bookingDate && nv_commonFlag)});nv_module.nv_exports.nv_parseMtRichTextRoomComment = nv_parseMtRichTextRoomComment;nv_module.nv_exports.nv_isNextDay = nv_isNextDay}const t={nv_exports:{}};n((function(n){n.startsWith("p_")&&(n="/"+n.slice(2)),n.endsWith(".wxs")&&(n=n.slice(0,n.length-4));const t=gdc(require(n),"nv_",2);return function(){return t}}),t.nv_exports,t),Object.assign(module,gdc(t,void 0,2));});R["mt/components/new-ktv-book/index"]=D("mt/components/new-ktv-book/index",(require,exports,module)=>{function n(nv_require,nv_exports,nv_module){var nv_addZero = (function (nv_num){if (nv_num < 10){return("0" + nv_num)};return(nv_num)});var nv_parseMtRichTextRoomComment = (function (nv_mtRichTextRoomComment){return(nv_JSON.nv_parse(nv_mtRichTextRoomComment) || [])});var nv_isNextDay = (function (nv_selectedDate,nv_periodPoint,nv_index){var nv_timeStamp = nv_periodPoint[((nt_0=(nv_index),null==nt_0?undefined:'number'=== typeof nt_0?nt_0:"nv_"+nt_0))].nv_timeStamp;var nv_bookingDate = nv_addZero(nv_getDate(nv_timeStamp).nv_getDate());var nv_commonFlag = nv_selectedDate !== "" && nv_bookingDate !== nv_selectedDate;if (nv_index === 0){return(nv_commonFlag)};var nv_preTimeStamp = nv_periodPoint[((nt_1=(nv_index - 1),null==nt_1?undefined:'number'=== typeof nt_1?nt_1:"nv_"+nt_1))].nv_timeStamp;var nv_preBookingDate = nv_addZero(nv_getDate(nv_preTimeStamp).nv_getDate());return(nv_preBookingDate !== nv_bookingDate && nv_commonFlag)});var nv_stringify = (function (nv_obj){return(nv_JSON.nv_stringify(nv_obj))});nv_module.nv_exports.nv_parseMtRichTextRoomComment = nv_parseMtRichTextRoomComment;nv_module.nv_exports.nv_isNextDay = nv_isNextDay;nv_module.nv_exports.nv_stringify = nv_stringify}const t={nv_exports:{}};n((function(n){n.startsWith("p_")&&(n="/"+n.slice(2)),n.endsWith(".wxs")&&(n=n.slice(0,n.length-4));const t=gdc(require(n),"nv_",2);return function(){return t}}),t.nv_exports,t),Object.assign(module,gdc(t,void 0,2));})});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("mt/components/beauty-product-shelf/config.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.host=void 0;var o=Symbol(),t=Symbol(),e=Symbol(),p=t;exports.host=p===o||p===e?"http://mapi.51ping.com":"https://mapi.dianping.com";
},{isPage:false,isComponent:false,currentFile:'mt/components/beauty-product-shelf/config.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("mt/components/component-city-pick/city.api.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.getTotalCity=exports.getSearchRes=exports.getForeignSearchApi=void 0;var e=require("../../../@babel/runtime/helpers/objectSpread2"),t=require("../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("index",{privacyMode:!0,monitorMode:!0});exports.getTotalCity=function(){return new Promise((function(e,i){var r={prod:!0,ci:1,uuid:getApp().globalData.uuid,historyCityIds:"",apiVersion:4},a=getApp().globalData.cityInfo?getApp().globalData.cityInfo.lat:"",o=getApp().globalData.cityInfo?getApp().globalData.cityInfo.lng:"";a&&o&&(r.lat=a,r.lng=o),t.request({url:"https://apimobile.meituan.com/group/v1/city/mergeCityList",data:r,success:function(t){if(1===t.data.code)return e(t.data.data);i("getCityList---\x3eError")},fail:function(){i("getCityList---\x3eError")}})}))},exports.getSearchRes=function(e){return new Promise((function(i,r){t.request({url:"https://apimobile.meituan.com/group/v1/area/search/"+e,success:function(e){return i(e)},fail:function(){r("getCitySearchResult---\x3efail")}})}))},exports.getForeignSearchApi=function(i){return new Promise((function(r,a){var o={ci:105,uuid:getApp().globalData.uuid,channel:"meituan",utm_medium:"iphone",sourceType:"oversea"};t.request({url:"https://portal-portm.meituan.com/weapp/meituan/proxy/iohhotel/searchapi/v3/AreaSuggest",data:e(e({},i),o),method:"GET",success:function(e){var t=e.data;return r(t)},fail:function(e){a(e)}})}))};
},{isPage:false,isComponent:false,currentFile:'mt/components/component-city-pick/city.api.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("mt/components/component-city-pick/filter.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../../@babel/runtime/helpers/Arrayincludes"),require("../../../@babel/runtime/helpers/Arrayincludes"),require("../../../@babel/runtime/helpers/Arrayincludes"),Object.defineProperty(exports,"__esModule",{value:!0}),exports.splitKeyordHighLight=exports.handleSuggestList=exports.getTabList=exports.getDefHotCity=exports.gatCityIdList=exports.cityToGroup=void 0,require("../../../@babel/runtime/helpers/Arrayincludes");var t=exports.gatCityIdList=[118,402,401,710,707,704,705,706,708,709,711,712,713,714,715,717,719,721,855,1191,1238],e=(exports.cityToGroup=function(t){var e=arguments.length>1&&void 0!==arguments[1]?arguments[1]:[],r=t.reduce((function(t,e){var r=e.pinyin[0].toUpperCase();return t[r]=t[r]||[],t[r].push(e),t}),{}),i=[],n="ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");return n.forEach((function(t){var n=r[t]||[];n.length&&(e.push({name:t,id:t}),i.push({group:t,values:n}))})),{cityKeys:e,cityGroup:i}},exports.getDefHotCity=function(t){return t.filter((function(t){return"S"===t.rank||"A"===t.rank})).slice(0,9)},exports.getTabList=function(e){var r=e.tabList,i=e.cityList,n={};return i.forEach((function(t){var e=t.id,r=t.name,i=t.pinyin,s=t.rawOffset,o=t.stdOffset,c=t.dstOffset;n[e]={name:r,pinyin:i,rawOffset:s,stdOffset:o,dstOffset:c}})),r=r.filter((function(e){return e.recommendList&&e.recommendList.length>0&&(e.recommendList[0].cityList=e.recommendList[0].cityList.filter((function(e){return e=Object.assign(e,n[e.id]),!t.includes(e.id)}))),e.countryList=e.countryList.filter((function(e){return e.name=n[e.countryId].name,e.cityList=e.cityidList.filter((function(e){return!t.includes(e)})).map((function(t){return Object.assign({id:t},n[t])})),e.cityList.length>12&&(e.sliceCityList=e.cityList.slice(0,11),e.sliceCityList.push({id:"getMore",name:"更多",countryId:e.countryId,countryName:e.name}),e.needMore=!0),!t.includes(e.countryId)})),"港澳台"!==e.groupName}))},exports.splitKeyordHighLight=function(t,e){var r=e.replace(t,"/".concat(t,"/")).split("/");return r.forEach((function(e,i){r[i]=e===t?{style:"color: #FF5050",value:e}:{style:"",value:e}})),r});exports.handleSuggestList=function(t,r){if(Array.isArray(t))return t.map((function(t){return{keywordList:e(r,t.name),keyword:t.name,wordEn:t.nameEn,score:t.scoreInfo,position:t.parentName,extraInfo:t.tag,iconUrl:t.iconUrl,associateList:t.hotwordOrAreaList,cityId:t.cityId,cityName:t.cityName,mainType:t.mainType,type:t.type,isForeign:t.isForeign,isrec:t.isrec,rawOffset:t.rawOffset,dstOffset:t.dstOffset}}))};
},{isPage:false,isComponent:false,currentFile:'mt/components/component-city-pick/filter.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("mt/components/food/shop-member-card/report.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("../../../../@babel/runtime/helpers/objectSpread2"),e=getApp(),o={ERROR:"error",INFO:"info",WARN:"warn",DEBUG:"debug"},t={SCRIPT:"jsError",AJAX:"ajaxError",RESOURCE:"resourceError"},a=((module.__info||{}).meta||{}).env||"production",n=new e.owl.OWL({project:"com.sankuai.meishimp.mtwxapp",devMode:"production"!==a}),s=function(r,e,o){var t=n.newMetric();t.setMetric(r,e),t.setTags(o||{}),t.report()};module.exports={errorReport:function(e,a,s){if(a){var c=a instanceof Error?a:new Error(JSON.stringify(a)),i=s||{},R=i.category,u=i.level,p=i.tags,E=void 0===p?{}:p;c.content=c.stack||c.message,c.sec_category=e,c.category=R||t.SCRIPT,c.level=u||o.ERROR,c.tags=r(r({},E),{},{stack:c.stack,message:c.message}),n.error.pushError(c,!0)}},metricReport:s,owlPvMetricReport:function(e,o){var t=getCurrentPages()||{},a=t[t.length-2]||{},n=a.route||a.__route__||"Unknown";s(e,1,r({referer:n},o))},OWL_ERROR_LEVEL:o,OWL_ERROR_CATEGORY:t};
},{isPage:false,isComponent:false,currentFile:'mt/components/food/shop-member-card/report.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("mt/components/food/shop-member-card/service.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.request=exports.$_get=void 0;var e=require("../../../../@babel/runtime/helpers/objectSpread2"),r=require("./report.js"),t=require("../../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("index",{privacyMode:!0,monitorMode:!0}),n={code:404,msg:"网络错误，请稍后重试"},o=getApp(),i=exports.$_get=function(e,r,t){if(!r)return e;if(!e)return t;var n,o=JSON.stringify(r).match(/[^.,\s\[\]\'\"]+/g);if(!o)return t;for(var i=e,u=0,a=o.length;u<a;u++){if(null==(n=i[o[u]]))return t;i=n}return n},u=function(u){Object.assign(u,{type:u.type||"form"}),u.header=e(e({},u.header),{},{unionId:i(o,"globalData.unionId","")});var a=e({useSign:!0,useSignAndSiua:!0},u);return t.request(a).then((function(e){var t=(e||{}).statusCode,o=i(e,"data.code");return 406!==o&&403!==t||(0,r.errorReport)("food-request-crawler","".concat(t,"|").concat(o),{tags:{url:u.url}}),200===t?e.data:n})).catch((function(e){throw(0,r.errorReport)("common-request-fail",e,{tags:{url:u.url},level:r.OWL_ERROR_LEVEL.INFO}),e}))};exports.request=function(e,r,t){return r?(console.log("====login====="),new Promise((function(r,n){o.login((function(){var t=e.data||{},n=o.globalData||{},i=n.token,a=void 0===i?"":i,s=n.openId,d=void 0===s?"":s,c=n.userId,l=void 0===c?"":c;t.token=a,t.openid=d,t.userid=l,e.data=t,u(e).then((function(e){r(e)}))}),(function(){}),{sessionEvent:{naviBack:function(){t&&n()}}})}))):u(e)};
},{isPage:false,isComponent:false,currentFile:'mt/components/food/shop-member-card/service.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("mt/components/mt-ktv-booking-shelf/components/midas-simple/event.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var o={};function r(r,c){r&&c&&(o[r]=o[r]||[]).push(c)}function c(r,c){if(r)if(void 0!==c)for(var f=o[r]=o[r]||[],n=100;n--;){var t=f.indexOf(c);if(-1===t)break;f.splice(t,1)}else o[r]=[]}function f(r,c,f){(o[r]=o[r]||[]).forEach((function(o){o.call(f,c)}))}exports.on=r,exports.off=c,exports.emit=f,exports.onScroll=function(o){r("scroll",o)},exports.offScroll=function(o){c("scroll",o)},exports.triggerScroll=function(o){f("scroll",o)};
},{isPage:false,isComponent:false,currentFile:'mt/components/mt-ktv-booking-shelf/components/midas-simple/event.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("mt/components/mt-ktv-booking-shelf/components/midas-simple/outlet.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("./event.js"),e=require("./utils.js"),l=require("./owl.js");exports.triggerScroll=r.triggerScroll,exports.clearImpression=function(r){e.clearImpression(r)},exports.clearAllImpression=function(){e.clearAllImpression()},exports.setOwlErrorCallback=l.setOwlErrorCallback;
},{isPage:false,isComponent:false,currentFile:'mt/components/mt-ktv-booking-shelf/components/midas-simple/outlet.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("mt/components/mt-ktv-booking-shelf/components/midas-simple/owl.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r;exports.OWL_TYPE_DIANPING="dianping",exports.OWL_TYPE_MEITUAN="meituan",exports.setOwl=function(o,t){t===exports.OWL_TYPE_DIANPING&&(r={addError:function(r,t){o&&o.error&&o.error&&o.error.addError(r,t,!0)}})},exports.setOwlErrorCallback=function(o){"function"==typeof o&&(r={addError:function(r,t){o(r,t)}})},exports.errorLog=function(o,t){if(r)try{var e="midas error:"+(o?o+",":"")+(t&&t.errMsg||"");r&&r.addError(e,t,!0)}catch(r){}},exports.tryRun=function(r){try{return r()}catch(r){exports.errorLog("tryRun",r)}return!1};
},{isPage:false,isComponent:false,currentFile:'mt/components/mt-ktv-booking-shelf/components/midas-simple/owl.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("mt/components/mt-ktv-booking-shelf/components/midas-simple/utils.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var n=[];exports.addCleanImpressionFn=function(r){n.push(r)},exports.clearImpression=function(r){n.forEach((function(n){n&&n(r)}))},exports.clearAllImpression=function(){n.forEach((function(n){n&&n(null,!0)}))},exports.removeCleanImpressionFn=function(r){for(var e=n.length;e>-1;e--)n[e]===r&&n.splice(e,1)},exports.createMidasFactory=function(n){return function(){return n+(new Date).valueOf().toString(16)+""+parseInt(1e10*Math.random()).toString(16)}};
},{isPage:false,isComponent:false,currentFile:'mt/components/mt-ktv-booking-shelf/components/midas-simple/utils.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("mt/components/new-ktv-book/config.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.PATH=exports.MTCof=exports.HOST=exports.DPCof=void 0;exports.MTCof={platform:2,clientType:202},exports.DPCof={platform:1,clientType:102},exports.HOST="https://mapi.dianping.com",exports.PATH={DATE_FILTER:"/api/dzviewscene/productshelf/dzbookshelf",TIME_FILTER:"/api/dzviewscene/other/dzpopup"};
},{isPage:false,isComponent:false,currentFile:'mt/components/new-ktv-book/config.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("mt/components/new-ktv-book/http.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.getFetch=function(t,n){return new Promise((function(r,o){e.request({url:t,data:n,method:"get",header:{"content-type":"application/x-www-form-urlencoded"},success:function(e){return function(e){return e&&e.data}(e)?r(e.data):o(e.data)},fail:function(e){o(e)}})}))};var e=require("../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("index",{privacyMode:!0,monitorMode:!0});
},{isPage:false,isComponent:false,currentFile:'mt/components/new-ktv-book/http.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("mt/components/shop-backroom-reserve/vendors/finger.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function t(t){return Math.sqrt(t.x*t.x+t.y*t.y)}function i(i,s){var h=function(i,s){var h=t(i)*t(s);if(0===h)return 0;var n=function(t,i){return t.x*i.x+t.y*i.y}(i,s)/h;return n>1&&(n=1),Math.acos(n)}(i,s);return function(t,i){return t.x*i.y-i.x*t.y}(i,s)>0&&(h*=-1),180*h/Math.PI}var s=function(t){this.preV={x:null,y:null},this.pinchStartLen=null,this.scale=1,this.isDoubleTap=!1,this.rotate=t.rotate||function(){},this.touchStart=t.touchStart||function(){},this.multipointStart=t.multipointStart||function(){},this.multipointEnd=t.multipointEnd||function(){},this.pinch=t.pinch||function(){},this.swipe=t.swipe||function(){},this.tap=t.tap||function(){},this.doubleTap=t.doubleTap||function(){},this.longTap=t.longTap||function(){},this.singleTap=t.singleTap||function(){},this.pressMove=t.pressMove||function(){},this.touchMove=t.touchMove||function(){},this.touchEnd=t.touchEnd||function(){},this.touchCancel=t.touchCancel||function(){},this.delta=null,this.last=null,this.now=null,this.tapTimeout=null,this.touchTimeout=null,this.longTapTimeout=null,this.swipeTimeout=null,this.x1=this.x2=this.y1=this.y2=null,this.preTapPosition={x:null,y:null}};s.prototype={start:function(i){if(i.touches){this.now=Date.now(),this.x1=i.touches[0].pageX,this.y1=i.touches[0].pageY,this.delta=this.now-(this.last||this.now),this.touchStart(i),null!==this.preTapPosition.x&&(this.isDoubleTap=this.delta>0&&this.delta<=250&&Math.abs(this.preTapPosition.x-this.x1)<30&&Math.abs(this.preTapPosition.y-this.y1)<30),this.preTapPosition.x=this.x1,this.preTapPosition.y=this.y1,this.last=this.now;var s=this.preV;if(i.touches.length>1){this._cancelLongTap();var h={x:i.touches[1].pageX-this.x1,y:i.touches[1].pageY-this.y1};s.x=h.x,s.y=h.y,this.pinchStartLen=t(s),this.multipointStart(i)}this.longTapTimeout=setTimeout(function(){this.longTap(i)}.bind(this),750)}},move:function(s){if(s.touches){var h=this.preV,n=s.touches.length,e=s.touches[0].pageX,o=s.touches[0].pageY;if(this.isDoubleTap=!1,n>1){var u={x:s.touches[1].pageX-e,y:s.touches[1].pageY-o};null!==h.x&&(this.pinchStartLen>0&&(s.scale=t(u)/this.pinchStartLen,this.pinch(s)),s.angle=i(u,h),this.rotate(s)),h.x=u.x,h.y=u.y}else null!==this.x2?(s.deltaX=e-this.x2,s.deltaY=o-this.y2):(s.deltaX=0,s.deltaY=0),this.pressMove(s);this.touchMove(s),this._cancelLongTap(),this.x2=e,this.y2=o,s.touches.length>1&&this._cancelLongTap()}},end:function(t){this._cancelLongTap();var i=this;t.touches.length<2&&this.multipointEnd(t),this.touchEnd(t),this.x2&&Math.abs(this.x1-this.x2)>30||this.y2&&Math.abs(this.preV.y-this.y2)>30?(t.direction=this._swipeDirection(this.x1,this.x2,this.y1,this.y2),this.swipeTimeout=setTimeout((function(){i.swipe(t)}),0)):this.tapTimeout=setTimeout((function(){i.tap(t),i.isDoubleTap?(i.doubleTap(t),clearTimeout(i.touchTimeout),i.isDoubleTap=!1):i.touchTimeout=setTimeout((function(){i.singleTap(t)}),250)}),0),this.preV.x=0,this.preV.y=0,this.scale=1,this.pinchStartLen=null,this.x1=this.x2=this.y1=this.y2=null},cancel:function(t){clearTimeout(this.touchTimeout),clearTimeout(this.tapTimeout),clearTimeout(this.longTapTimeout),clearTimeout(this.swipeTimeout),this.preV.x=0,this.preV.y=0,this.scale=1,this.pinchStartLen=null,this.x1=this.x2=this.y1=this.y2=null,this.touchCancel(t)},_cancelLongTap:function(){clearTimeout(this.longTapTimeout)},_swipeDirection:function(t,i,s,h){return Math.abs(t-i)>=Math.abs(s-h)?t-i>0?"Left":"Right":s-h>0?"Up":"Down"}},module.exports=s;
},{isPage:false,isComponent:false,currentFile:'mt/components/shop-backroom-reserve/vendors/finger.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("mt/mtpt-async-entry.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";module.exports={};
},{isPage:false,isComponent:false,currentFile:'mt/mtpt-async-entry.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("mt/pages/order/order.api.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=getApp(),e=require("../../../config.js"),a=require("../../../utils/util.js"),o=e.couponApi,r=e.foodOrderVoucherApi;module.exports={getYuleCoupon:function(e){var r=e.dealId,i=e.price,n=e.quantity,u=e.cityid,d=e.offlinechannel,c=e.type,l=void 0===c?0:c;return a.request(o,{query:{promoproduct:JSON.stringify({productid:r,productcode:1,price:i,quantity:n}),token:t.globalData.token,cityid:u,start:0,limit:25,type:l,platform:7005e4,offlinechannel:d}}).then((function(t){var e=t.data&&t.data.data&&t.data.data.list.length>0?t.data.data.list:null;return e&&e.forEach&&e.forEach((function(t){t.canUse=!0})),e}))},getvouchers:function(e){var o=e.dealId,i=e.price,n=e.quantity,u=t.globalData.token,d=t.globalData.userId;return a.request(r,{method:"POST",query:{uuid:t.globalData.uuid,userid:d,token:u,method:"getvouchers",app_platform:"mt"},type:"form",data:{json:JSON.stringify([{method:"getvouchers",params:{dealid:o,userid:d,price:i*n,platform:"128",osname:"mt_wx",token:u}}])}}).then((function(t){var e=t.data&&t.data[0]?t.data[0].data:null;return e&&e.forEach&&e.forEach((function(t){t.amount=t.value,t.id=t.code,t.cipher=t.code,t.bottomRightText=t.endTimeDesc,t.limitText=t.description,t.titleText=t.title})),e}))}};
},{isPage:false,isComponent:false,currentFile:'mt/pages/order/order.api.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("mt/pages/poi/poi-share.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.getShareImgData=void 0;var e=require("../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("index",{privacyMode:!0,monitorMode:!0}),t=require("../../../utils/util.js"),o="https://p0.meituan.net/codeman/a561feca08e38fcbcf3e88d6c69d47e559018.jpg@110w_110h_1e_1c_100Q";exports.getShareImgData=function(a,c,n){var i,r;return c&&0!==Object.keys(c).length&&(i=c.hasActivity,r=c.wxQrCode),new Promise((function(c){var p={type:"rect",x:0,y:0,width:490,height:690,color:"#fff"},s={type:"image",url:a.headIcon.split("@")[0],x:30,y:68,width:430,height:430,radius:24,bcolor:"#D9D9D9"},l={type:"text",text:"吃 喝 玩 乐  尽 在 美 团",size:21,x:141,y:44,color:"#848484"},d={type:"text",text:a.name.length>16?a.name.slice(0,14)+"...":a.name,size:21,x:30,y:550,color:"#333333",font:"normal bold 10px arial,sans-serif"},x={type:"text",size:18,text:a.score+"分",x:150,y:585,color:"#FA952F"},u=["https://p0.meituan.net/wxapp/0c285c4ec3d18919ee1141e4f123fd7c1026.png","https://p1.meituan.net/wxapp/d2424cf1c17dfe0194206f5670247b681138.png","https://p0.meituan.net/wxapp/f719afccda6d34ae9b716b1020a0c3341138.png"].map((function(t){return new Promise((function(o){e.downloadFile({url:t,success:function(e){e.tempFilePath?o(e.tempFilePath):(console.log("图片下载失败, tempFilePath",t,e),o(t))},fail:function(e){console.log("图片加载失败",e),o(t)}})}))}));Promise.all(u).then((function(e){console.log("tempUrls",e);var u=[];a.scoreArr.map((function(t,o){u.push({type:"image",url:e[t],width:18,height:18,x:30+22*o,y:568})}));var h={type:"text",text:a.avgPrice?"￥".concat(a.avgPrice,"/人"):"",size:16,x:200,y:585,color:"#999999"},m={type:"text",text:a.address.length>16?a.address.slice(0,14)+"...":a.address,size:19,x:30,y:616,color:"#333333"},f={type:"text",text:a.phone,size:19,x:30,y:649,color:"#333333"},g={type:"text",text:1===i?"长按识别二维码":"长按识别小程序码",size:15,x:340,y:650,color:"#999999"},y={type:"image",url:o,x:350,y:520,height:110,width:110};return n?(y.nextStep=!0,y.x=336,y.url=n.url||"",g.text="长按识别二维码",void c([p,s,l,d,x].concat(u,[h,m,f,y,g]))):1===i?(y.url=r?"https://meishi.meituan.com/i/qrcode/qr?content=".concat(encodeURIComponent(r),"&width=110&mr=0"):o,y.x=336,void c([p,s,l,d,x].concat(u,[h,m,f,y,g]))):void t.request({url:"".concat("https://web.meituan.com/web/wx/QRCode?","scene=").concat(a.id,"&page=mt/pages/poi/poi")}).then((function(e){y.url=0==e.data.code&&e.data.data?t.formatImageUrl(e.data.data,"200w_200h","","https"):o,c([p,s,l,d,x].concat(u,[h,m,f,y,g]))})).catch((function(){c([p,s,l,d,x].concat(u,[h,m,f,y,g]))}))})).catch((function(e){console.log("err",e)}))}))};
},{isPage:false,isComponent:false,currentFile:'mt/pages/poi/poi-share.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("mt/utils/commonPoi.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../@babel/runtime/helpers/typeof"),t=require("../../@babel/runtime/helpers/objectSpread2"),a=require("../../@babel/runtime/helpers/slicedToArray"),r=require("../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("index",{privacyMode:!0,monitorMode:!0}),o=require("../../npm/@dp/adu_track/index.js"),i=require("../../utils/util.js"),n=require("../../config.js"),s=require("../../utils/lx.js"),c=require("../../utils/performance.js").metrics,d=require("../../utils/raptor-click-keys.js").foodPoiAddressClick,u=require("../../utils/pt-report.js").recordAction,l=getApp(),p="",g={address:"b_c85efyiq",phone:"b_nieuly7v",voucher:"b_xjycxzkf",group:"b_zpwckh51",collect:"b_isze6tb2",nearRecommend:"b_group_9y1q0lyt_mc"},f="b_group_b_at2288e5_mv",m="b_group_9y1q0lyt_mv",h=null;function v(){if(r.canIUse("createSelectorQuery")){var e=this,t=[];r.createSelectorQuery().selectAll(".deal-item").boundingClientRect().exec((function(a){a[0]&&(console.log(a[0],"setNearRecommendDot"),t=a[0].map((function(t){var a=t.dataset,r=a.id,o=a.index,i=a.type;return t.bottom+=e.scrollTop,t.top+=e.scrollTop,t.dataset.vallab=JSON.stringify({poi_id:e.extraData.poiId,share_scene:p,type:i,id:r,index:o}),t})),h||(h=new i.ViewGA({visibleHeight:l.globalData.sysInfo.windowHeight,percent:.7,lx:s,bid:m})),h.addDots(t),h.init())}))}}function I(e,t){var a=this;r.setStorage({key:e,data:t,success:function(){a.setData({isCallAppInPoi:!1})}})}module.exports={getAllPoiInfo:function(){var e=arguments.length>0&&void 0!==arguments[0]&&arguments[0];return i.request({url:n.allPoiInfo,method:"GET",mtsi:!0,data:{poiId:this.extraData.poiId,poiIdEncrypt:this.extraData.poiIdEncrypt||"",isDaoZong:e}})},getPoiStatus:function(){return i.request({url:n.poiStatus,method:"GET",data:{poiId:this.extraData.poiId,poiIdEncrypt:this.extraData.poiIdEncrypt||""}})},getDacheInfo:function(e){var t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:"MTMP_MEISHI_POI_DETAIL_PAGE",a=this,r=e.id,o=e.name,s=e.lat,c=e.lng;l.getCityInfo({useIpGeo:!0}).then((function(e){return i.request({url:n.dacheInfoApi,query:{poiId:r,businessPage:t,cityId:e.id,poiName:o,poiLat:s,poiLng:c},mtsi:!0}).then((function(e){if(e&&e.data&&0===e.data.code&&e.data.entranceInfoV2){var t=e.data.entranceInfoV2;a.setData({dacheUrl:t.skipUrl})}}))}))},getPoiBasicInfo:function(e){var t=e.data;return t.headIcon&&(t.headIcon=i.fixImageUrl(t.headIcon)),t.squareimgurl&&(t.squareimgurl=i.fixImageUrl(t.squareimgurl)),t.scoreArr=i.getScoreArr(t.score||0),t.featureMenus=t.featureMenus&&t.featureMenus.split(",").slice(0,20),t},getNear:function(e,t){var a=this,r="".concat(n.nearsApi).concat(this.extraData.poiId);i.request({url:r,mtsi:!0,data:{uuid:l.globalData.uuid,ci:e.id,version_name:"",mypos:"".concat(t.lat,",").concat(t.lng)},success:function(e){console.log("附近推荐",e.data),e&&e.data&&e.data.data&&(e.data.data.forEach((function(e){e.imageUrl=i.formatImgURI(e.imageUrl,{w:200,h:200,e:1,c:1}),e.url=e.url.indexOf("?")>-1?"".concat(e.url,"&lch=").concat("","agroup_bWXApp_cPOI_dRecoNearby"):"".concat(e.url,"?lch=").concat("","agroup_bWXApp_cPOI_dRecoNearby")})),a.setData({nears:e.data.data},(function(){setTimeout((function(){v.call(a)}),1500)})))}})},onPageShow:function(e,t){var a=this;p=1036===l.globalData.scene?"T":"F";var r=l.globalData.foodShareCode||-999;e=e||{},l.getOpenId((function(o){var n={poi_id:a.extraData.poiId,custom:{open_id:o,source:a.data.utm_source,sharecode:r,code_id:e.code_id||-999,share_id:e.share_id||-999,share_source:e.share_source||-999}};t&&(n.custom.alliance=t),l.lxPvReport(i.getCid(),n).then((function(){s.moduleView(f,{poi_id:a.extraData.poiId,share_scene:p})}))}))},adTrack:function(e){var t=this,a=e.id,r=e.ad_source,i={env:"product",ishttp:!1};"union"==r&&l.getOpenId().then((function(n){o.init(e,{mtadshop_id:a,openid:n},i),t.ad_source=r}))},setMidasParam:function(e){var r=this,o=this.data.midasParams;return Promise.all([l.getOpenId(),l.getUUID(),l.getCityInfo({useIpGeo:!0})]).then((function(i){var n=a(i,3),s=n[0],c=n[1],d=n[2];r.setData({midasParams:t(t({},o),{},{slotId:60021,appVersion:l.version,userId:l.globalData.userId||0,customModuleTitle:"小伙伴还喜欢",openId:s,cuid:c,cityId:d.id||0,lng:d.lng||0,lat:d.lat||0,shopLng:e.lng||0,shopLat:e.lat||0,shopId:e.id,showType:e.firstCate&&e.firstCate[0]||0,ext:{userToken:l.globalData.token}}),couponBagOptions:{shopId:e.id}})}))},openLocation:function(e){var t=e.currentTarget.dataset,a=t.lng,o=t.lat,i=t.title,n=t.address;u(d,{type:"navigate"}),r.openLocation({latitude:o,longitude:a,scale:28,address:n,name:i,type:"mt",from:"food"})},moduleClick:function(e){var t=g[e.currentTarget&&e.currentTarget.dataset&&e.currentTarget.dataset.type||"none"]||"";t&&s.moduleClick(t,{poi_id:this.extraData.poiId})},lxShareReport:function(t,a,r,o,i,n){var c=this;l.getOpenId((function(d){var u={open_id:d,poi_id:c.data.poi.id};"分享"!==r&&"收藏"!==r&&(u.source=c.data.utm_source),r&&(u.button_name=r),i&&(u.sharecode=o||-999),n&&"object"===e(n)&&Object.assign(u,n),s[t](a,u)}))},handleClick:function(e){var t=e.currentTarget.dataset,a=t.id,o=t.index,n=t.type,c=t.url;switch(t.genre){case"nearRecommend":s.moduleClick(g.nearRecommend,{poi_id:this.extraData.poiId,share_scene:p,type:n,id:a,index:o})}this.data.isCallAppInPoi?I.call(this,"_backAppInPoiDate_",i.formatDate(new Date)):c&&r.navigateTo({url:"".concat(c)})},launchAppError:function(e){console.log("-------------唤起失败回调-------------",e);var t=e.currentTarget.dataset.url;t&&r.navigateTo({url:"".concat(t)})},judgeCallAppInPoi:function(){var e=i.formatDate(new Date),t=r.getStorageSync("_backAppInPoiDate_"),a=l.globalData,o=a.scene,n=a.abTestParam;return 1036===o&&!n&&(!t||t!==e)},debounce:function(e,t,a){var r,o;return t=void 0===t?500:t,a=void 0===a||a,function(){var i=this,n=arguments;if(r&&clearTimeout(r),a){var s=!r;r=setTimeout((function(){r=null}),t),s&&(o=e.apply(i,n))}else r=setTimeout((function(){e.apply(i,n)}),t);return o}},lxReport:function(t,a,r){var o=this;if(r&&r.open_id)l.getOpenId((function(i){var n={open_id:i,poi_id:o.data.poi.id};r&&"object"===e(r)&&Object.assign(n,r),s[t](a,n)}));else{var i={poi_id:this.data.poi.id};r&&"object"===e(r)&&Object.assign(i,r),s[t](a,i)}},validatePoiid:function(e){if(!e||!/^[0-9]*$/.test(e)){var t=l&&l.owl,a=getCurrentPages(),r=a[a.length-1],o=a[a.length-2],i={scene:l.globalData&&l.globalData.scene,curPath:r.route,curOptions:JSON.stringify(r.options)};o&&(i.prePath=o.route,i.preOptions=JSON.stringify(o.options)),t&&t.error&&t.error.addError("上报不合法POIID:".concat(e),{msg:JSON.stringify(i),level:"error"},!0)}},createPerformanceObserver:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:function(){};if(r.getPerformance){var t=r.getPerformance();this.performanceObserver=t.createObserver(e),this.performanceObserver.observe({entryTypes:["navigation"]})}},destroyPerformanceObserver:function(){this.performanceObserver&&this.performanceObserver.disconnect()},reportMetrics:function(e){var t=this[e],a=t.startTime,r=t.endTime,o=t.hasReport,i=t.pageName,n=t.key;a&&r&&!o&&(c.addPoint({pageName:i,key:n,step:"1",duration:r-a}),this[e].hasReport=!0)},formatUrl:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};return Object.keys(e).map((function(t){return"".concat(t,"=").concat(e[t])})).join("&")}};
},{isPage:false,isComponent:false,currentFile:'mt/utils/commonPoi.js'});