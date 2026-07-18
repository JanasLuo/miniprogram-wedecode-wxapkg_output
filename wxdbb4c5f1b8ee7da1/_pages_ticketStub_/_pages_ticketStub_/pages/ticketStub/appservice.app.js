/*v0.5vv_20211229_syb_scopedata*/global.__wcc_version__='v0.5vv_20211229_syb_scopedata';global.__wcc_version_info__={"customComponents":true,"fixZeroRpx":true,"propValueDeepCopy":false};
var $gwxc
var $gaic={}
$gwx49=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx49 || [];
function gz$gwx49_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx49_1)return __WXML_GLOBAL__.ops_cached.$gwx49_1
__WXML_GLOBAL__.ops_cached.$gwx49_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'blindBox'])
Z([3,'noop'])
Z([a,[3,'blind-box-modal '],[[2,'?:'],[[7],[3,'hideShowBlindBoxModal']],[1,'hide-blind-box-modal'],[1,'']]])
Z([a,[3,'background-color: '],[[7],[3,'blindBoxBgColor']],[3,'; background-image: url('],[[7],[3,'blindBoxHeadImage']],[3,'); pointer-events: '],[[2,'?:'],[[7],[3,'isShowBlindBoxRule']],[1,'none'],[1,'auto']]])
Z([[7],[3,'blindBoxSelectedId']])
Z([[7],[3,'hasBlindBoxRule']])
Z([[7],[3,'isShowBlindBoxRule']])
})(__WXML_GLOBAL__.ops_cached.$gwx49_1);return __WXML_GLOBAL__.ops_cached.$gwx49_1
}
function gz$gwx49_2(){
if( __WXML_GLOBAL__.ops_cached.$gwx49_2)return __WXML_GLOBAL__.ops_cached.$gwx49_2
__WXML_GLOBAL__.ops_cached.$gwx49_2=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'customModal'])
Z([3,'customLabelModal'])
Z([3,'customNickModal'])
})(__WXML_GLOBAL__.ops_cached.$gwx49_2);return __WXML_GLOBAL__.ops_cached.$gwx49_2
}
function gz$gwx49_3(){
if( __WXML_GLOBAL__.ops_cached.$gwx49_3)return __WXML_GLOBAL__.ops_cached.$gwx49_3
__WXML_GLOBAL__.ops_cached.$gwx49_3=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'modal'])
Z([[7],[3,'visible']])
Z([3,'doNothing'])
Z([3,'my-modal'])
Z([[2,'||'],[[2,'==='],[[7],[3,'modalType']],[1,'no-ticket']],[[2,'==='],[[7],[3,'modalType']],[1,'no-sp-ticket']]])
Z([3,'errModal'])
Z([[7],[3,'visibleErr']])
})(__WXML_GLOBAL__.ops_cached.$gwx49_3);return __WXML_GLOBAL__.ops_cached.$gwx49_3
}
function gz$gwx49_4(){
if( __WXML_GLOBAL__.ops_cached.$gwx49_4)return __WXML_GLOBAL__.ops_cached.$gwx49_4
__WXML_GLOBAL__.ops_cached.$gwx49_4=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'movieCard'])
Z([[6],[[7],[3,'movie']],[3,'img']])
Z([[2,'?:'],[[6],[[7],[3,'movie']],[3,'id']],[1,'onTapNavi'],[1,'doNothing']])
Z([3,'movie-container'])
Z([a,[3,'/pages/movie/movie?movieId\x3d'],[[6],[[7],[3,'movie']],[3,'id']],[3,'\x26preImg\x3d'],z[1],[3,'\x26preName\x3d'],[[6],[[7],[3,'movie']],[3,'nm']]])
Z([[2,'||'],[[2,'||'],[[6],[[7],[3,'movie']],[3,'nm']],[[6],[[7],[3,'movie']],[3,'enm']]],[[6],[[7],[3,'movie']],[3,'img']]])
Z([[2,'||'],[[2,'==='],[[6],[[7],[3,'movie']],[3,'showst']],[[6],[[7],[3,'SHOW_ST']],[3,'ORDER']]],[[2,'==='],[[6],[[7],[3,'movie']],[3,'showst']],[[6],[[7],[3,'SHOW_ST']],[3,'SALE']]]])
Z([3,'wishTap'])
Z([a,[3,'movie-btn '],[[2,'?:'],[[2,'!'],[[6],[[7],[3,'movie']],[3,'wishst']]],[1,'btn-wish'],[1,'btn-wished']]])
Z([[2,'!'],[[6],[[7],[3,'movie']],[3,'wishst']]])
})(__WXML_GLOBAL__.ops_cached.$gwx49_4);return __WXML_GLOBAL__.ops_cached.$gwx49_4
}
__WXML_GLOBAL__.ops_set.$gwx49=z;
__WXML_GLOBAL__.ops_init.$gwx49=true;
var nv_require=function(){var nnm={};var nom={};return function(n){if(n[0]==='p'&&n[1]==='_'&&f_[n.slice(2)])return f_[n.slice(2)];return function(){if(!nnm[n]) return undefined;try{if(!nom[n])nom[n]=nnm[n]();return nom[n];}catch(e){e.message=e.message.replace(/nv_/g,'');var tmp = e.stack.substring(0,e.stack.lastIndexOf(n));e.stack = tmp.substring(0,tmp.lastIndexOf('\n'));e.stack = e.stack.replace(/\snv_/g,' ');e.stack = $gstack(e.stack);e.stack += '\n    at ' + n.substring(2);console.error(e);}
}}}()
var x=['./pages/ticketStub/template/_blind-box.wxml','./pages/ticketStub/template/_custom.wxml','./pages/ticketStub/template/_modal.wxml','./pages/ticketStub/template/_movie-card.wxml'];d_[x[0]]={}
d_[x[0]]["blindBox"]=function(e,s,r,gg){
var z=gz$gwx49_1()
var b=x[0]+':blindBox'
r.wxVkey=b
gg.f=$gdc(f_["./pages/ticketStub/template/_blind-box.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_n('view')
_rz(z,oB,'catchtap',1,e,s,gg)
var oD=_mz(z,'view',['class',2,'style',1],[],e,s,gg)
var fE=_v()
_(oD,fE)
if(_oz(z,4,e,s,gg)){fE.wxVkey=1
}
var cF=_v()
_(oD,cF)
if(_oz(z,5,e,s,gg)){cF.wxVkey=1
}
fE.wxXCkey=1
cF.wxXCkey=1
_(oB,oD)
var xC=_v()
_(oB,xC)
if(_oz(z,6,e,s,gg)){xC.wxVkey=1
}
xC.wxXCkey=1
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m0=function(e,s,r,gg){
var z=gz$gwx49_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
d_[x[1]]={}
d_[x[1]]["customModal"]=function(e,s,r,gg){
var z=gz$gwx49_2()
var b=x[1]+':customModal'
r.wxVkey=b
gg.f=$gdc(f_["./pages/ticketStub/template/_custom.wxml"],"",1)
if(p_[b]){_wl(b,x[1]);return}
p_[b]=true
try{
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[1]]["customLabelModal"]=function(e,s,r,gg){
var z=gz$gwx49_2()
var b=x[1]+':customLabelModal'
r.wxVkey=b
gg.f=$gdc(f_["./pages/ticketStub/template/_custom.wxml"],"",1)
if(p_[b]){_wl(b,x[1]);return}
p_[b]=true
try{
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[1]]["customNickModal"]=function(e,s,r,gg){
var z=gz$gwx49_2()
var b=x[1]+':customNickModal'
r.wxVkey=b
gg.f=$gdc(f_["./pages/ticketStub/template/_custom.wxml"],"",1)
if(p_[b]){_wl(b,x[1]);return}
p_[b]=true
try{
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m1=function(e,s,r,gg){
var z=gz$gwx49_2()
return r
}
e_[x[1]]={f:m1,j:[],i:[],ti:[],ic:[]}
d_[x[2]]={}
d_[x[2]]["modal"]=function(e,s,r,gg){
var z=gz$gwx49_3()
var b=x[2]+':modal'
r.wxVkey=b
gg.f=$gdc(f_["./pages/ticketStub/template/_modal.wxml"],"",1)
if(p_[b]){_wl(b,x[2]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,1,e,s,gg)){oB.wxVkey=1
var xC=_mz(z,'div',['catchtap',2,'class',1],[],e,s,gg)
var oD=_v()
_(xC,oD)
if(_oz(z,4,e,s,gg)){oD.wxVkey=1
}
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
d_[x[2]]["errModal"]=function(e,s,r,gg){
var z=gz$gwx49_3()
var b=x[2]+':errModal'
r.wxVkey=b
gg.f=$gdc(f_["./pages/ticketStub/template/_modal.wxml"],"",1)
if(p_[b]){_wl(b,x[2]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,6,e,s,gg)){oB.wxVkey=1
}
oB.wxXCkey=1
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m2=function(e,s,r,gg){
var z=gz$gwx49_3()
return r
}
e_[x[2]]={f:m2,j:[],i:[],ti:[],ic:[]}
d_[x[3]]={}
d_[x[3]]["movieCard"]=function(e,s,r,gg){
var z=gz$gwx49_4()
var b=x[3]+':movieCard'
r.wxVkey=b
gg.f=$gdc(f_["./pages/ticketStub/template/_movie-card.wxml"],"",1)
if(p_[b]){_wl(b,x[3]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,1,e,s,gg)){oB.wxVkey=1
var xC=_mz(z,'view',['catchtap',2,'class',1,'data-url',2],[],e,s,gg)
var oD=_v()
_(xC,oD)
if(_oz(z,5,e,s,gg)){oD.wxVkey=1
}
var fE=_v()
_(xC,fE)
if(_oz(z,6,e,s,gg)){fE.wxVkey=1
}
else{fE.wxVkey=2
var cF=_mz(z,'view',['catchtap',7,'class',1],[],e,s,gg)
var hG=_v()
_(cF,hG)
if(_oz(z,9,e,s,gg)){hG.wxVkey=1
}
hG.wxXCkey=1
_(fE,cF)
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
var m3=function(e,s,r,gg){
var z=gz$gwx49_4()
return r
}
e_[x[3]]={f:m3,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx49";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||true)$gwx49();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/ticketStub/template/_blind-box.wxml'] = [$gwx49, './pages/ticketStub/template/_blind-box.wxml'];else __wxAppCode__['pages/ticketStub/template/_blind-box.wxml'] = $gwx49( './pages/ticketStub/template/_blind-box.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/ticketStub/template/_custom.wxml'] = [$gwx49, './pages/ticketStub/template/_custom.wxml'];else __wxAppCode__['pages/ticketStub/template/_custom.wxml'] = $gwx49( './pages/ticketStub/template/_custom.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/ticketStub/template/_modal.wxml'] = [$gwx49, './pages/ticketStub/template/_modal.wxml'];else __wxAppCode__['pages/ticketStub/template/_modal.wxml'] = $gwx49( './pages/ticketStub/template/_modal.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/ticketStub/template/_movie-card.wxml'] = [$gwx49, './pages/ticketStub/template/_movie-card.wxml'];else __wxAppCode__['pages/ticketStub/template/_movie-card.wxml'] = $gwx49( './pages/ticketStub/template/_movie-card.wxml' );
	;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/ticketStub/_api.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";Object.defineProperty(exports,"__esModule",{value:!0});var t=Object.assign||function(t){for(var e=1;e<arguments.length;e++){var n=arguments[e];for(var o in n)Object.prototype.hasOwnProperty.call(n,o)&&(t[o]=n[o])}return t};exports.tangApi=function(t){return o.default.db.collection("activity-data").doc(t).get().then((function(t){return"document.get:ok"===t.errMsg?t.data.data:null}))},exports.stubListV2Api=function(e){return r.request().get("/ticketStub/listV2").header({token:r.getPropSafely("$user.token",r,""),"content-type":"application/json"}).query(t({},e,{channelId:r.channelId})).host("ticketStub").end().then((function(t){return t.body}))},exports.saveImageApi=function(t){return r.request().post("/ticketStub/saveImageUrl").header({token:r.getPropSafely("$user.token",r,"")}).send(t).host("ticketStub").allowErrObj().end().then((function(t){return t.body}))},exports.checkActivityInfoApi=function(t){return r.request().get("/ticketStub/checkActivityInfo").header({token:r.getPropSafely("$user.token",r,""),"content-type":"application/json",channelId:r.channelId,clientType:r.clientType||"",ci:r.getPropSafely("$location.city.id",r,0),uuid:r.$uuidV2}).query({activityId:t}).host("ticketStub").end().then((function(t){return t.body}))},exports.getUnclaimedStubList=function(){return r.request().get("/ticketStub/notObtainedV2").header({token:r.getPropSafely("$user.token",r,""),"content-type":"application/json"}).host("ticketStub").end().then((function(t){return t.body}))},exports.getActivityList=function(){return r.request().get("/ticketStub/activityList").header({token:r.getPropSafely("$user.token",r,""),"content-type":"application/json"}).host("ticketStub").end().then((function(t){return t.body}))},exports.getUserInfo=function(){return r.request().get("/ticketStub/userInfo").header({token:r.getPropSafely("$user.token",r,""),"content-type":"application/json",channelId:r.channelId}).host("ticketStub").end().then((function(t){return t.body}))},exports.getTicketStubStyle=function(t){return r.request().post("/ticketStub/getTicketStubStyle").header({token:r.getPropSafely("$user.token",r,""),"content-type":"application/json"}).query(t).host("ticketStub").end().then((function(t){return t.body}))},exports.reviewNickName=function(e){return r.request().get("/ticketStub/customizedNickName").header({token:r.getPropSafely("$user.token",r,""),"content-type":"application/json"}).query(t({},e,{channelId:r.channelId})).host("ticketStub").end().then((function(t){return t.body}))},exports.getTicketStubStatus=function(e){return r.request().get("/ticketStub/getTicketStubStatus").header({token:r.getPropSafely("$user.token",r,""),"content-type":"application/json"}).query(t({},e,{channelId:r.channelId})).host("ticketStub").allowErrObj().end().then((function(t){return t.body}))},exports.getActivityGroupInfo=function(t){return r.request().get("/ticketStub/getActivityGroupInfo").header({token:r.getPropSafely("$user.token",r,""),"content-type":"application/json"}).query(t).host("ticketStub").end().then((function(t){return t.body}))};var e,n=require("../../scripts/cloud"),o=(e=n)&&e.__esModule?e:{default:e},r=getApp()}();
},{isPage:false,isComponent:false,currentFile:'pages/ticketStub/_api.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/ticketStub/_constants.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";module.exports={ACTIVE_END_PNG:"https://obj.pipi.cn/festatic/common/image/93f23f55754e565dbbf72fe3ffa97435.png",SHOW_ST:{COMING:1,OFFLINE:2,SALE:3,ORDER:4},STATUS_TYPE:{NORMAL:"00",DATA_ERR:"01",NET_ERR:"02"},ERR_PNG:"https://obj.pipi.cn/festatic/common/image/55cadeaf784471972c664c17d64d5527.png",COUPON_TYPE:{1:"代金券",2:"通兑券",4:"折扣券"},COUPON_UNIT_TYPE:{1:"元",2:"元",4:"折"},I_HOST:{test:"i.test.maoyan.com",staging:"i.st.maoyan.com",prod:"i.maoyan.com"},BUTTON_ICON:{DOWNLOAD:"https://obj.pipi.cn/prevue/d40112aca3bd44bcc52d94ff2b168d5b.png",SHARE:"https://obj.pipi.cn/prevue/3b9368b62b3b15c635de8576ddf50790.png",TICKET_HOLDER:"https://p0.pipi.cn/mediaplus/fe_rock_web/0fa334fc8d314d3cbcf87b5e28450784adb43.png?imageMogr2/thumbnail/2500x2500%3E",HANDSEL:"https://p0.pipi.cn/mediaplus/fe_rock_web/cdf05c14e3277e25cb5c29ba259f153c639bc.png?imageMogr2/thumbnail/2500x2500%3E",HANDSEL_DISABLED:"https://p0.pipi.cn/mediaplus/fe_rock_web/cdf05c14e32ea425cbf87bba259f153c3ce4d.png?imageMogr2/thumbnail/2500x2500%3E",PRINT:"https://obj.pipi.cn/prevue/51f1f47fbb959421a06e31bcfdc95ce8.png",PRINT_DISABLED:"https://obj.pipi.cn/prevue/6d204814ae7dbbb27b2233527266115f.png"},RARITY_STUB_IMAGE:"https://obj.pipi.cn/tangram/299e50c1f6b604bfb414cc7f92206117.png",RARITY_STUB_LOGO:"https://p0.pipi.cn/rock/prod/common/image/ec5b40b52de214e39acb8a1aed4592f8.png?imageMogr2/thumbnail/2500x2500%3E"}}();
},{isPage:false,isComponent:false,currentFile:'pages/ticketStub/_constants.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/ticketStub/_util.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.getPrintStubDrawData=exports.getShareStubDrawData=exports.getStubDrawData=void 0;var t=Object.assign||function(t){for(var e=1;e<arguments.length;e++){var r=arguments[e];for(var i in r)Object.prototype.hasOwnProperty.call(r,i)&&(t[i]=r[i])}return t},e=function(t,e){if(Array.isArray(t))return t;if(Symbol.iterator in Object(t))return function(t,e){var r=[],i=!0,d=!1,a=void 0;try{for(var o,h=t[Symbol.iterator]();!(i=(o=h.next()).done)&&(r.push(o.value),!e||r.length!==e);i=!0);}catch(t){d=!0,a=t}finally{try{!i&&h.return&&h.return()}finally{if(d)throw a}}return r}(t,e);throw new TypeError("Invalid attempt to destructure non-iterable instance")},r=require("../../scripts/utils"),i=720/470,d={0:14.399993896484375,1:14.399993896484375,2:14.399993896484375,3:14.399993896484375,4:14.399993896484375,5:14.399993896484375,6:14.399993896484375,7:14.399993896484375,8:14.399993896484375,9:14.399993896484375," ":7.9919891357421875,"!":7.9919891357421875,'"':10.24798583984375,"#":14.399993896484375,$:14.399993896484375,"%":23.279998779296875,"&":17.423995971679688,"'":5.855987548828125,"(":7.9919891357421875,")":7.9919891357421875,"*":12.143997192382812,"+":14.519989013671875,",":6.33599853515625,"-":14.519989013671875,".":6.33599853515625,"/":12,":":6.33599853515625,";":6.33599853515625,"<":14.519989013671875,"=":14.519989013671875,">":14.519989013671875,"?":12.887985229492188,A:15.767990112304688,B:16.24798583984375,C:17.47198486328125,D:16.943984985351562,E:15.287994384765625,F:13.847991943359375,G:17.951995849609375,H:17.279998779296875,I:8,J:12.407989501953125,K:16.55999755859375,L:14.11199951171875,M:21.167999267578125,N:17.255996704101562,O:18.407989501953125,P:15.407989501953125,Q:18.407989501953125,R:16.2239990234375,S:15.167999267578125,T:14.855987548828125,U:17.135986328125,V:15.33599853515625,W:22.319992065429688,X:15.287994384765625,Y:15.887985229492188,Z:14.975997924804688,"[":7.9919891357421875,"]":7.9919891357421875,"^":12.431991577148438,_:12,"`":7.9919891357421875,a:13.415985107421875,b:14.063995361328125,c:13.12799072265625,d:14.063995361328125,e:13.319992065429688,f:8.951995849609375,g:14.183990478515625,h:13.343994140625,i:6.1439971923828125,j:6.407989501953125,k:12.695999145507812,l:5.6399993896484375,m:20.519989013671875,n:13.415985107421875,o:14.063995361328125,p:14.063995361328125,q:14.063995361328125,r:8.759994506835938,s:12.1199951171875,t:8.519989013671875,u:13.439987182617188,v:11.5679931640625,w:18.1199951171875,x:12.215988159179688,y:11.90399169921875,z:11.68798828125,"{":7.9919891357421875,"|":4.67999267578125,"}":7.9919891357421875,"~":12,"":0},a=function(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"",r=arguments.length>1&&void 0!==arguments[1]?arguments[1]:null,i=0;if(r){var a=r.split(" "),o=e(a,2),h=o[0],n=(o[1],parseInt(h));if(n)for(var g=n/24,x=0;x<t.length;x++)i+=d[t[x]]?d[t[x]]*g:24*g}return i},o=function(t,e,r){if(a(t,r)<e)return t;for(var i=t,d=1;d<=i.length;d++){var o=i.substring(0,i.length-d)+"...";if(a(o,r)<=e){i=o;break}}return i};exports.getStubDrawData=function(t){var e=t.movieName,d=void 0===e?"":e,h=t.hall,n=void 0===h?"":h,g=t.showTime,x=t.seat,u=void 0===x?"":x,l=t.cinemaName,y=void 0===l?"":l,w=t.stubBgType,p=t.stubBgImage,f=t.stubBgVideoCover,c=t.stubBgColor,b=void 0===c?"#ffffff":c,s=t.rarityStubImage,m=t.rarityStubLogo,T=t.showTicketInfo,z=void 0===T||T,I=t.userName,A=void 0===I?"":I,S=t.serialNumBgImage,v=t.stubNumber,R=t.leftCharacterImg,F=t.rightCharacterImg,C=t.firstUserName,M=void 0===C?"":C,B=t.secondtUserName,k=void 0===B?"":B,D=t.addTag,L=t.customTicketConfig,P=void 0===L?{}:L,N=t.ticketStubImageType,j=void 0===N?1:N,H=t.fontColor||"#ffffff",O=(0,r.formatDate)(g,"yyyy/MM/dd hh:mm"),U=u.split(":"),W=o(U[0]+"排"+U[1]+"座 "+n+" "+y,210,"9px PingFangSC-Medium"),E=a(String(v),"10px MaoYanHeiTi-Regular"),Y=2*E+10+100,_="",q=0,V=0,G=0;2!==j||2===j&&D?(_=o(A,87,"10px PingFangSC-Medium"),q=a(_,"10px PingFangSC-Medium",!0)):(V=a(M,"10px PingFangSC-Medium",!0),G=k?a(k,"10px PingFangSC-Medium",!0):0);var J={width:720,height:1354,imgArr:[{drawType:"image",url:1!==w?p:f,x:25,y:24,height:971,width:670,zIndex:30,borderRadius:6,id:2}],rectArr:[{drawType:"rect",x:0,y:0,height:996,width:720,zIndex:1,backgroundColor:b,borderWidth:.01,borderTopLeftRadius:18,borderTopRightRadius:18},{drawType:"rect",x:53,y:1023,height:6,width:30,zIndex:2,backgroundColor:"rgba(0, 0, 0, .5)"},{drawType:"rect",x:126,y:1023,height:6,width:30,zIndex:2,backgroundColor:"rgba(0, 0, 0, .5)"},{drawType:"rect",x:199,y:1023,height:6,width:30,zIndex:2,backgroundColor:"rgba(0, 0, 0, .5)"},{drawType:"rect",x:272,y:1023,height:6,width:30,zIndex:2,backgroundColor:"rgba(0, 0, 0, .5)"},{drawType:"rect",x:345,y:1023,height:6,width:30,zIndex:2,backgroundColor:"rgba(0, 0, 0, .5)"},{drawType:"rect",x:418,y:1023,height:6,width:30,zIndex:2,backgroundColor:"rgba(0, 0, 0, .5)"},{drawType:"rect",x:491,y:1023,height:6,width:30,zIndex:2,backgroundColor:"rgba(0, 0, 0, .5)"},{drawType:"rect",x:564,y:1023,height:6,width:30,zIndex:2,backgroundColor:"rgba(0, 0, 0, .5)"},{drawType:"rect",x:637,y:1023,height:6,width:30,zIndex:2,backgroundColor:"rgba(0, 0, 0, .5)"},{drawType:"rect",x:0,y:1056,height:298,width:720,zIndex:5,backgroundColor:b,borderBottomLeftRadius:18,borderBottomRightRadius:18}],avatarArr:[],circleArr:[],textArr:[{drawType:"text",x:36,y:1100,zIndex:11,color:H,text:o(d,s&&m?158:210,"15px PingFangSC-Medium"),fontSize:46,fontWeight:600,textAlign:"left",id:6,width:119,height:64},{drawType:"text",x:36,y:1173,zIndex:11,color:(0,r.hexToRgba)(H,.9),text:O,fontSize:28,textAlign:"left",width:116,height:40,id:7}],lineArr:[{drawType:"line",borderWidth:.5,borderColor:"rgba(255, 255, 255, .8)",points:[{x:34,y:1264},{x:686,y:1264}],id:9,zIndex:9,x:null,y:null}],shapeArr:[{drawType:"shape",borderWidth:.01,points:[{x:0,y:996},{x:720,y:996},{x:690,y:1026},{x:720,y:1056},{x:0,y:1056},{x:30,y:1026}],backgroundColor:b,id:3,zIndex:1}]};return s&&m&&(J.imgArr=J.imgArr.concat([{drawType:"image",url:s,x:0,y:0,width:720,height:1354,zIndex:10,id:10},{drawType:"image",url:m,x:518,y:996,width:202,height:184,zIndex:23,id:23}])),z&&J.textArr.push({drawType:"text",x:36,y:1219,zIndex:11,color:(0,r.hexToRgba)(H,.8),text:W,fontSize:28,width:588,height:40,textAlign:"left",id:8}),v&&R&&F&&(J.imgArr.push({drawType:"image",url:S,x:0,y:995,height:86,width:720,zIndex:20,id:66},{drawType:"image",url:R,x:Math.round((470-Y)/2*i),y:1013,height:28,width:21,zIndex:30,id:67},{drawType:"image",url:F,x:Math.round(((470-Y)/2+14+10+2*E)*i),y:1013,height:28,width:132,zIndex:30,id:68}),J.textArr.push({drawType:"text",x:Math.round(((470-Y)/2+14+6+E)*i),y:1026,zIndex:30,color:"#ffffff",fontFamily:"MaoYanHeiTi-H1",text:v,fontSize:31,width:Math.round(E*i),height:40,lineHeight:40,textAlign:"center",id:88})),!D&&2===j&&M?(J.textArr.push({drawType:"text",x:36,y:1306,zIndex:11,color:H,text:M,fontSize:31,height:31,textAlign:"left",id:8},{drawType:"text",x:Math.ceil((24+2*(V+G)+(k?38:6))*i),y:1306,zIndex:11,color:(0,r.hexToRgba)(H,.8),text:"专属",fontSize:31,height:40,textAlign:"left",id:8}),J.imgArr.push({drawType:"image",url:"https://obj.pipi.cn/festatic/common/image/46ff5be6df56facfa7364a6becd3b4ba.png?imageMogr2/thumbnail/2500x2500%3E",x:0,y:1262,height:92,width:720,zIndex:7,id:69}),k&&J.textArr.push({drawType:"text",x:Math.round((24+2*V+8)*i),y:1306,zIndex:11,color:(0,r.hexToRgba)(H,.8),text:"&",fontSize:31,height:40,textAlign:"left",id:8},{drawType:"text",x:Math.round((24+2*V+32)*i),y:1306,zIndex:11,color:H,text:k,fontSize:31,height:31,textAlign:"left",id:8})):(J.textArr.push({drawType:"text",x:36,y:1306,zIndex:11,color:H,text:_,fontSize:31,width:211,height:31,textAlign:"left",id:8},{drawType:"text",x:Math.ceil((24+2*q+6)*i),y:1306,zIndex:11,color:(0,r.hexToRgba)(H,.8),text:"专属",fontSize:31,width:588,height:40,textAlign:"left",id:8}),D&&P.customTagImage&&J.imgArr.push({drawType:"image",url:P.customTagImage,x:383,y:1268,height:80,width:303,zIndex:25,id:70})),J},exports.getShareStubDrawData=function(t){var e=t.isRarityStub,r=t.userName,i=void 0===r?"":r,d=t.avatarUrl,a=t.imageUrl,h=t.erCodeImg,n=t.rarityStubBgImg,g=t.normalStubBgImg,x=t.isHistoryStub,u={width:966,height:1962,imgArr:[{drawType:"image",url:g,x:0,y:0,width:966,height:1962,zIndex:1,borderTopLeftRadius:28,borderTopRightRadius:28,borderBottomLeftRadius:28,borderBottomRightRadius:28,id:1},{drawType:"image",url:d,x:34,y:43,width:129,height:129,zIndex:2,id:2,borderTopLeftRadius:64,borderTopRightRadius:64,borderBottomLeftRadius:64,borderBottomRightRadius:64},{drawType:"image",url:a,x:120,y:x?386:288,width:720,height:x?1158:1354,zIndex:5,borderTopLeftRadius:28,borderTopRightRadius:28,borderBottomLeftRadius:28,borderBottomRightRadius:28,id:5},{drawType:"image",url:h,x:755,y:1751,width:169,height:169,zIndex:13,id:13}],rectArr:[{drawType:"rect",x:0,y:1703,height:257,width:965,zIndex:6,id:6,borderRadius:28,backgroundColor:"rgba(255, 255, 255, .16)"},{drawType:"rect",x:741,y:1737,height:196,width:196,zIndex:12,borderRadius:28,id:12}],avatarArr:[],circleArr:[],textArr:[{drawType:"text",x:193,y:144,zIndex:3,color:"rgba(255, 255, 255, .7)",text:"我刚刚在猫眼获取了专属数字票根",fontSize:40,textAlign:"left",id:4,width:286,height:40},{drawType:"text",x:193,y:75,zIndex:3,color:"#FFFFFF",text:o(i,239,"15px PingFangSC-Medium"),fontSize:46,textAlign:"left",height:46,id:3,width:90},{drawType:"text",x:36,y:1785,zIndex:7,color:"rgba(254, 254, 254, .7)",text:"扫码查看完整票根",fontSize:40,textAlign:"left",id:7,width:152,height:40},{drawType:"text",x:391,y:1877,zIndex:8,color:"#61BDFF",text:"数字票根",fontSize:49,textAlign:"left",id:10,width:76,height:49},{drawType:"text",x:36,y:1877,zIndex:8,color:"#FFFFFF",text:"来",fontSize:46,textAlign:"left",id:8,width:19,height:46},{drawType:"text",x:87,y:1877,zIndex:8,color:"#FFFFFF",text:"猫眼",fontSize:49,textAlign:"left",id:9,width:46,height:49},{drawType:"text",x:196,y:1877,zIndex:8,color:"#FFFFFF",text:"购票可获",fontSize:46,textAlign:"left",id:10,width:76,height:46}],lineArr:[],shapeArr:[]};return e&&(u.imgArr=u.imgArr.concat([{drawType:"image",url:n,x:12,y:165,width:941,height:1578,zIndex:2,id:16}])),u},exports.getPrintStubDrawData=function(e){var r=e.imageUrl,i=e.rarityStubImage,d=e.stubBgColor;return{width:756,height:1382,imgArr:[t({},i?{drawType:"image",url:i,x:0,y:0,width:756,height:1382,zIndex:2,id:2}:{}),{drawType:"image",url:r,x:18,y:14,width:720,height:1354,zIndex:3,id:3,borderTopLeftRadius:18,borderTopRightRadius:18,borderBottomLeftRadius:18,borderBottomRightRadius:18}],rectArr:[{drawType:"rect",x:0,y:0,height:1382,width:756,zIndex:1,id:1,backgroundColor:d}],avatarArr:[],circleArr:[],textArr:[],lineArr:[],shapeArr:[]}}}();
},{isPage:false,isComponent:false,currentFile:'pages/ticketStub/_util.js'});