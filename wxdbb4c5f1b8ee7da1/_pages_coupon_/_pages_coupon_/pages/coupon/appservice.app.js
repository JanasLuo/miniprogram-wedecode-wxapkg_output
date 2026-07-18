/*v0.5vv_20211229_syb_scopedata*/global.__wcc_version__='v0.5vv_20211229_syb_scopedata';global.__wcc_version_info__={"customComponents":true,"fixZeroRpx":true,"propValueDeepCopy":false};
var $gwxc
var $gaic={}
$gwx12=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx12 || [];
function gz$gwx12_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx12_1)return __WXML_GLOBAL__.ops_cached.$gwx12_1
__WXML_GLOBAL__.ops_cached.$gwx12_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'movieBaseCard'])
Z([[6],[[7],[3,'movie']],[3,'img']])
Z([[2,'?:'],[[6],[[7],[3,'movie']],[3,'id']],[1,'onTapNavi'],[1,'doNothing']])
Z([3,'movie-content'])
Z([a,[3,'/pages/movie/movie?movieId\x3d'],[[6],[[7],[3,'movie']],[3,'id']],[3,'\x26preImg\x3d'],z[1],[3,'\x26preName\x3d'],[[6],[[7],[3,'movie']],[3,'nm']]])
Z([3,'b_movie_ol4z99us_mc'])
Z([[2,'&&'],[[7],[3,'movie']],[[6],[[7],[3,'movie']],[3,'img']]])
Z([a,[3,'movie-info '],[[2,'?:'],[[7],[3,'isTips']],[1,'tips-black'],[1,'']]])
Z([[2,'||'],[[2,'||'],[[6],[[7],[3,'movie']],[3,'nm']],[[6],[[7],[3,'movie']],[3,'enm']]],[[6],[[7],[3,'movie']],[3,'img']]])
Z([[2,'&&'],[[6],[[7],[3,'movie']],[3,'src']],[[6],[[7],[3,'movie']],[3,'dur']]])
Z([[7],[3,'isCardBuy']])
Z([[2,'?:'],[[7],[3,'isUnWish']],[[7],[3,'wishTap']],[1,'cancelToast']])
Z([[2,'?:'],[[7],[3,'isUnWish']],[1,'btn-wish'],[1,'btn-wished']])
Z([[7],[3,'isUnWish']])
Z([3,'movieCard'])
Z([[9],[[9],[[9],[[8],'movie',[[7],[3,'movie']]],[[8],'isCardBuy',[[7],[3,'isCardBuy']]]],[[8],'isUnWish',[[7],[3,'isUnWish']]]],[[8],'wishTap',[1,'cardWish']]])
Z(z[0])
Z([3,'movieTipsCard'])
Z([[2,'&&'],[[7],[3,'movie']],[[2,'>'],[[6],[[7],[3,'movie']],[3,'id']],[1,0]]])
Z([[9],[[9],[[9],[[8],'movie',[[7],[3,'movie']]],[[8],'isUnWish',[[7],[3,'isUnWish']]]],[[8],'wishTap',[1,'wishAndSubscribe']]],[[8],'isTips',[1,true]]])
Z(z[0])
})(__WXML_GLOBAL__.ops_cached.$gwx12_1);return __WXML_GLOBAL__.ops_cached.$gwx12_1
}
function gz$gwx12_2(){
if( __WXML_GLOBAL__.ops_cached.$gwx12_2)return __WXML_GLOBAL__.ops_cached.$gwx12_2
__WXML_GLOBAL__.ops_cached.$gwx12_2=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'tips-want-see'])
Z([[7],[3,'isGuideA']])
Z(z[0])
Z([a,[3,'position: '],[[2,'||'],[[7],[3,'positionValue']],[1,'absolute']]])
Z(z[1])
Z(z[1])
Z([3,'guideA'])
Z([[7],[3,'show']])
Z([3,'guideB'])
Z(z[7])
})(__WXML_GLOBAL__.ops_cached.$gwx12_2);return __WXML_GLOBAL__.ops_cached.$gwx12_2
}
__WXML_GLOBAL__.ops_set.$gwx12=z;
__WXML_GLOBAL__.ops_init.$gwx12=true;
var nv_require=function(){var nnm={};var nom={};return function(n){if(n[0]==='p'&&n[1]==='_'&&f_[n.slice(2)])return f_[n.slice(2)];return function(){if(!nnm[n]) return undefined;try{if(!nom[n])nom[n]=nnm[n]();return nom[n];}catch(e){e.message=e.message.replace(/nv_/g,'');var tmp = e.stack.substring(0,e.stack.lastIndexOf(n));e.stack = tmp.substring(0,tmp.lastIndexOf('\n'));e.stack = e.stack.replace(/\snv_/g,' ');e.stack = $gstack(e.stack);e.stack += '\n    at ' + n.substring(2);console.error(e);}
}}}()
var x=['./pages/coupon/template/_movie-card.wxml','../../../tpl/movie-tag.wxml','./pages/coupon/template/_pop_want-see.wxml'];d_[x[0]]={}
d_[x[0]]["movieBaseCard"]=function(e,s,r,gg){
var z=gz$gwx12_1()
var b=x[0]+':movieBaseCard'
r.wxVkey=b
gg.f=$gdc(f_["./pages/coupon/template/_movie-card.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,1,e,s,gg)){oB.wxVkey=1
var xC=_mz(z,'view',['catchtap',2,'class',1,'data-url',2,'data-val_bid',3],[],e,s,gg)
var oD=_v()
_(xC,oD)
if(_oz(z,6,e,s,gg)){oD.wxVkey=1
}
var fE=_n('view')
_rz(z,fE,'class',7,e,s,gg)
var cF=_v()
_(fE,cF)
if(_oz(z,8,e,s,gg)){cF.wxVkey=1
var oH=_v()
_(cF,oH)
if(_oz(z,9,e,s,gg)){oH.wxVkey=1
}
oH.wxXCkey=1
}
var hG=_v()
_(fE,hG)
if(_oz(z,10,e,s,gg)){hG.wxVkey=1
}
else{hG.wxVkey=2
var cI=_mz(z,'view',['catchtap',11,'class',1],[],e,s,gg)
var oJ=_v()
_(cI,oJ)
if(_oz(z,13,e,s,gg)){oJ.wxVkey=1
}
oJ.wxXCkey=1
_(hG,cI)
}
cF.wxXCkey=1
hG.wxXCkey=1
_(xC,fE)
oD.wxXCkey=1
_(oB,xC)
}
oB.wxXCkey=1
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["movieCard"]=function(e,s,r,gg){
var z=gz$gwx12_1()
var b=x[0]+':movieCard'
r.wxVkey=b
gg.f=$gdc(f_["./pages/coupon/template/_movie-card.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
var xC=_oz(z,16,e,s,gg)
var oD=_gd(x[0],xC,e_,d_)
if(oD){
var fE=_1z(z,15,e,s,gg) || {}
var cur_globalf=gg.f
oB.wxXCkey=3
oD(fE,fE,oB,gg)
gg.f=cur_globalf
}
else _w(xC,x[0],1,1802)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["movieTipsCard"]=function(e,s,r,gg){
var z=gz$gwx12_1()
var b=x[0]+':movieTipsCard'
r.wxVkey=b
gg.f=$gdc(f_["./pages/coupon/template/_movie-card.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,18,e,s,gg)){oB.wxVkey=1
var xC=_v()
_(oB,xC)
var oD=_oz(z,20,e,s,gg)
var fE=_gd(x[0],oD,e_,d_)
if(fE){
var cF=_1z(z,19,e,s,gg) || {}
var cur_globalf=gg.f
xC.wxXCkey=3
fE(cF,cF,xC,gg)
gg.f=cur_globalf
}
else _w(oD,x[0],1,2340)
}
oB.wxXCkey=1
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m0=function(e,s,r,gg){
var z=gz$gwx12_1()
var oB=e_[x[0]].i
_ai(oB,x[1],e_,x[0],1,1)
oB.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[]}
d_[x[2]]={}
d_[x[2]]["tips-want-see"]=function(e,s,r,gg){
var z=gz$gwx12_2()
var b=x[2]+':tips-want-see'
r.wxVkey=b
gg.f=$gdc(f_["./pages/coupon/template/_pop_want-see.wxml"],"",1)
if(p_[b]){_wl(b,x[2]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,1,e,s,gg)){oB.wxVkey=1
var xC=_mz(z,'view',['class',2,'style',1],[],e,s,gg)
var oD=_v()
_(xC,oD)
if(_oz(z,4,e,s,gg)){oD.wxVkey=1
}
var fE=_v()
_(xC,fE)
if(_oz(z,5,e,s,gg)){fE.wxVkey=1
}
oD.wxXCkey=1
fE.wxXCkey=1
_(oB,xC)
}
oB.wxXCkey=1
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[2]]["guideA"]=function(e,s,r,gg){
var z=gz$gwx12_2()
var b=x[2]+':guideA'
r.wxVkey=b
gg.f=$gdc(f_["./pages/coupon/template/_pop_want-see.wxml"],"",1)
if(p_[b]){_wl(b,x[2]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,7,e,s,gg)){oB.wxVkey=1
}
oB.wxXCkey=1
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[2]]["guideB"]=function(e,s,r,gg){
var z=gz$gwx12_2()
var b=x[2]+':guideB'
r.wxVkey=b
gg.f=$gdc(f_["./pages/coupon/template/_pop_want-see.wxml"],"",1)
if(p_[b]){_wl(b,x[2]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,9,e,s,gg)){oB.wxVkey=1
}
oB.wxXCkey=1
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m1=function(e,s,r,gg){
var z=gz$gwx12_2()
return r
}
e_[x[2]]={f:m1,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx12";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||true)$gwx12();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/coupon/template/_movie-card.wxml'] = [$gwx12, './pages/coupon/template/_movie-card.wxml'];else __wxAppCode__['pages/coupon/template/_movie-card.wxml'] = $gwx12( './pages/coupon/template/_movie-card.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/coupon/template/_pop_want-see.wxml'] = [$gwx12, './pages/coupon/template/_pop_want-see.wxml'];else __wxAppCode__['pages/coupon/template/_pop_want-see.wxml'] = $gwx12( './pages/coupon/template/_pop_want-see.wxml' );
	;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/coupon/_constant.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";module.exports={TPLS:["yjHCfwmqC-RFHylS8yoLVk--mrKmA-ze02bHQOQD1F8","8B33u4mj899u7Sqwnc5ovuRybsqwU7J7dI69OjpOr5g","BxAXSu1hjap7-UzixE_bo3V-lah0Wz6ATTGAmXg4Ph8"],SUB_ICON:[{icon:"//obj.pipi.cn/festatic/common/image/f3c5b54ad4ad1435184aebd1481399f0.png",txt:"券到账提醒"},{icon:"//obj.pipi.cn/festatic/common/image/debab809c036ad46dcc626b8fef30055.png",txt:"影片上映提醒"},{icon:"//obj.pipi.cn/festatic/common/image/9f12f4a8b1b6062c31ca9bfc6e315b67.png",txt:"券过期提醒"}],MODAL_TIPS:[{icon:"//obj.pipi.cn/festatic/common/image/335311c2f739b63296907b4d0fd7bec4.png",txt:"电影开售第一时间通知你哦 ~ "},{icon:"//obj.pipi.cn/festatic/common/image/b2cc0c85e43041d0caa074096daff33d.png",txt:"还有优惠券到期提醒呢 ~"}],MESSAGE_MAP:{0:["//obj.pipi.cn/festatic/common/image/8858a54a07e3284bcf5fe0d59241c74a.png","领取成功！"],2:["//obj.pipi.cn/festatic/common/image/96012804a6e4aab29a155e136c2e0a95.png","已超量"],3:["//obj.pipi.cn/festatic/common/image/50f39faba4208cbb42e25bd52267d9f4.png","已领取"],6:["//obj.pipi.cn/festatic/common/image/96012804a6e4aab29a155e136c2e0a95.png","命中的领券方案中所配置的券已无余量"],9:["//obj.pipi.cn/festatic/common/image/a7e3412cbb2de44f1b7e014258e611ea.png","活动已结束，下次赶早哦"],10:["//obj.pipi.cn/festatic/common/image/32c1011c1d8ace60809527409ff3c441.png","活动还未开始"],16:["//obj.pipi.cn/festatic/common/image/f318ad652d1376cb796632e5c42fe790.png","今天活动已经结束啦，明天早点来哦～"],99:["//obj.pipi.cn/festatic/common/image/a73f593341e08e7830731f2401fde235.png","网络开小差了，请稍后重试"]},GUIDE_TYPE:{NUll:0,MOVIECARD:1,POP:2,RADICAL:3},BTN_TYPES:{HOTLIST:{status:0,text:"了解电影详情",bid:"b_movie_md9gxvp0_mc",url:"/pages/cinema/index?movieId=${id}"},BUY:{status:1,text:"去购票",bid:"b_movie_buyticketbutton_mc",url:"/pages/cinemasub/movie?movieId=${id}"},DETAIL:{status:2,text:"了解电影详情",bid:"b_movie_md9gxvp0_mc",url:"/pages/movie/movie?movieId=${id}"},CUSTOM:{status:3,text:"去购票",bid:"b_movie_buyticketbutton_mc",url:""}},MOVIE_CARD_BUY:{NO:!1,YES:!0}}}();
},{isPage:false,isComponent:false,currentFile:'pages/coupon/_constant.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/coupon/_coupon-api.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.loadActivity=function(t){return n.default.db.collection("activity-data").doc(t).get().then((function(t){return t.data.data}))},exports.loadUserGroup=function(t){return o.request().post("/activity/api/user/getGroupIds").query({channelId:o.channelId,activityId:t||""}).header({token:(o.$user||{}).token,"content-type":"application/json"}).host("userrelation").end().then((function(t){var e=t.body.data;return(void 0===e?[]:e)||[]}))};var t,e=require("../../scripts/cloud"),n=(t=e)&&t.__esModule?t:{default:t},o=getApp()}();
},{isPage:false,isComponent:false,currentFile:'pages/coupon/_coupon-api.js'});