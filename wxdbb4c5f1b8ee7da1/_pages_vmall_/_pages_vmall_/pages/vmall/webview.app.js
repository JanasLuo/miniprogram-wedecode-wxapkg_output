var __globalThis=(typeof __vd_version_info__!=='undefined'&&typeof __vd_version_info__.globalThis!=='undefined')?__vd_version_info__.globalThis:window;var __webviewId__=__webviewId__;var __wxAppCode__= __wxAppCode__||{};var __subPageFrameReady__=__globalThis.__subPageFrameReady__||function(){};var __WXML_GLOBAL__=__WXML_GLOBAL__||{entrys:{},defines:{},modules:{},ops:[],wxs_nf_init:undefined,total_ops:0};var __subPageFrameStartTime__=Date.now();;/*v0.5vv_20211229_syb_scopedata*/__globalThis.__wcc_version__='v0.5vv_20211229_syb_scopedata';__globalThis.__wcc_version_info__={"customComponents":true,"fixZeroRpx":true,"propValueDeepCopy":false};
var $gwxc
var $gaic={}
var outerGlobal=typeof __globalThis==='undefined'?window:__globalThis;$gwx22=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx22 || [];
function gz$gwx22_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx22_1)return __WXML_GLOBAL__.ops_cached.$gwx22_1
__WXML_GLOBAL__.ops_cached.$gwx22_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'orderItem'])
Z([3,'onTapDetail'])
Z([3,'order-item scroll-view-stats'])
Z([[7],[3,'bid_data']])
Z([[7],[3,'bid_val_lab']])
Z([[7],[3,'gotoDetail']])
Z([[7],[3,'orderId']])
Z([[7],[3,'mv_bid']])
Z([[7],[3,'vorderId']])
Z(z[4])
Z(z[8])
Z([[2,'!'],[[7],[3,'hideOrderHeader']]])
Z([a,[3,'orderType'],[[2,'?:'],[[7],[3,'refundStatus']],[1,'5'],[[7],[3,'mainStatus']]],[3,' order-header']])
Z([a,[[2,'||'],[[7],[3,'statusDesc']],[[6],[[7],[3,'mainDesc']],[[7],[3,'mainStatus']]]]])
Z([3,'order-content'])
Z([[2,'?:'],[[7],[3,'contentBackGd']],[1,'background: #FAFAFA;'],[1,'border-bottom: 1rpx solid #E8E8E8']])
Z([3,'product'])
Z([[7],[3,'skuList']])
Z([3,'skuId'])
Z([3,'productItem'])
Z([3,'imageWrap'])
Z([3,'onErrorImage'])
Z([[2,'||'],[[2,'+'],[[2,'+'],[[2,'+'],[[7],[3,'imageName']],[1,'.skuList.']],[[7],[3,'index']]],[1,'.skuPic']],[1,'']])
Z([3,'true'])
Z([[6],[[7],[3,'product']],[3,'skuPic']])
Z([3,'order-info'])
Z([3,'order-name text-ellipsis2'])
Z([a,[[6],[[7],[3,'product']],[3,'skuName']]])
Z([3,'order-price'])
Z([a,[[7],[3,'totalVirtualCoin']],[3,' 喵币']])
Z([3,'order-pay-price'])
Z([3,'实付'])
Z([3,'pay-num'])
Z([a,[[7],[3,'payVirtualCoin']]])
Z([3,'pay-unit'])
Z([3,'喵币'])
})(__WXML_GLOBAL__.ops_cached.$gwx22_1);return __WXML_GLOBAL__.ops_cached.$gwx22_1
}
__WXML_GLOBAL__.ops_set.$gwx22=z;
__WXML_GLOBAL__.ops_init.$gwx22=true;
var nv_require=function(){var nnm={};var nom={};return function(n){if(n[0]==='p'&&n[1]==='_'&&f_[n.slice(2)])return f_[n.slice(2)];return function(){if(!nnm[n]) return undefined;try{if(!nom[n])nom[n]=nnm[n]();return nom[n];}catch(e){e.message=e.message.replace(/nv_/g,'');var tmp = e.stack.substring(0,e.stack.lastIndexOf(n));e.stack = tmp.substring(0,tmp.lastIndexOf('\n'));e.stack = e.stack.replace(/\snv_/g,' ');e.stack = $gstack(e.stack);e.stack += '\n    at ' + n.substring(2);console.error(e);}
}}}()
var x=['./pages/vmall/tpl/order-item.wxml'];d_[x[0]]={}
d_[x[0]]["orderItem"]=function(e,s,r,gg){
var z=gz$gwx22_1()
var b=x[0]+':orderItem'
r.wxVkey=b
gg.f=$gdc(f_["./pages/vmall/tpl/order-item.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_mz(z,'view',['bindtap',1,'class',1,'data-bid-data',2,'data-bid-val-lab',3,'data-goto-detail',4,'data-order-id',5,'data-view_bid',6,'data-view_key',7,'data-view_lab',8,'data-vorder-id',9],[],e,s,gg)
var xC=_v()
_(oB,xC)
if(_oz(z,11,e,s,gg)){xC.wxVkey=1
var oD=_n('view')
_rz(z,oD,'class',12,e,s,gg)
var fE=_oz(z,13,e,s,gg)
_(oD,fE)
_(xC,oD)
}
var cF=_mz(z,'view',['class',14,'style',1],[],e,s,gg)
var hG=_v()
_(cF,hG)
var oH=function(oJ,cI,lK,gg){
var tM=_n('view')
_rz(z,tM,'class',19,oJ,cI,gg)
var eN=_n('view')
_rz(z,eN,'class',20,oJ,cI,gg)
var bO=_mz(z,'image',['binderror',21,'data-image-index',1,'lazyLoad',2,'src',3],[],oJ,cI,gg)
_(eN,bO)
_(tM,eN)
var oP=_n('view')
_rz(z,oP,'class',25,oJ,cI,gg)
var xQ=_n('view')
_rz(z,xQ,'class',26,oJ,cI,gg)
var oR=_oz(z,27,oJ,cI,gg)
_(xQ,oR)
_(oP,xQ)
var fS=_n('view')
_rz(z,fS,'class',28,oJ,cI,gg)
var cT=_oz(z,29,oJ,cI,gg)
_(fS,cT)
_(oP,fS)
_(tM,oP)
_(lK,tM)
return lK
}
hG.wxXCkey=2
_2z(z,17,oH,e,s,gg,hG,'product','index','skuId')
_(oB,cF)
var hU=_n('view')
_rz(z,hU,'class',30,e,s,gg)
var oV=_oz(z,31,e,s,gg)
_(hU,oV)
var cW=_n('view')
_rz(z,cW,'class',32,e,s,gg)
var oX=_oz(z,33,e,s,gg)
_(cW,oX)
_(hU,cW)
var lY=_n('view')
_rz(z,lY,'class',34,e,s,gg)
var aZ=_oz(z,35,e,s,gg)
_(lY,aZ)
_(hU,lY)
_(oB,hU)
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
var z=gz$gwx22_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx22";var main=e_[path].f
if (typeof global==="undefined")global={};global.f=$gdc(f_[path],"",1);
if(typeof(outerGlobal.__webview_engine_version__)!='undefined'&&outerGlobal.__webview_engine_version__+1e-6>=0.02+1e-6&&outerGlobal.__mergeData__)
{
env=outerGlobal.__mergeData__(env,dd);
}
try{
main(env,{},root,global);
_tsd(root)
if(typeof(outerGlobal.__webview_engine_version__)=='undefined'|| outerGlobal.__webview_engine_version__+1e-6<0.01+1e-6){return _ev(root);}
}catch(err){
console.log(err)
}
;g="";
return root;
}
}
}
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||true)$gwx22();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/vmall/tpl/order-item.wxml'] = [$gwx22, './pages/vmall/tpl/order-item.wxml'];else __wxAppCode__['pages/vmall/tpl/order-item.wxml'] = $gwx22( './pages/vmall/tpl/order-item.wxml' );
	;var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){var BASE_DEVICE_WIDTH = 750;
var isIOS=navigator.userAgent.match("iPhone");
var deviceWidth = window.screen.width || 375;
var deviceDPR = window.devicePixelRatio || 2;
var checkDeviceWidth = window.__checkDeviceWidth__ || function() {
var newDeviceWidth = window.screen.width || 375
var newDeviceDPR = window.devicePixelRatio || 2
var newDeviceHeight = window.screen.height || 375
if (window.screen.orientation && /^landscape/.test(window.screen.orientation.type || '')) newDeviceWidth = newDeviceHeight
if (newDeviceWidth !== deviceWidth || newDeviceDPR !== deviceDPR) {
deviceWidth = newDeviceWidth
deviceDPR = newDeviceDPR
}
}
checkDeviceWidth()
var eps = 1e-4;
var transformRPX = window.__transformRpx__ || function(number, newDeviceWidth) {
if ( number === 0 ) return 0;
number = number / BASE_DEVICE_WIDTH * ( newDeviceWidth || deviceWidth );
number = Math.floor(number + eps);
if (number === 0) {
if (deviceDPR === 1 || !isIOS) {
return 1;
} else {
return 0.5;
}
}
return number;
}
window.__rpxRecalculatingFuncs__ = window.__rpxRecalculatingFuncs__ || [];
var __COMMON_STYLESHEETS__ = __COMMON_STYLESHEETS__||{}
if (!__COMMON_STYLESHEETS__.hasOwnProperty('./pages/vmall/tpl/order-item.wxss'))__COMMON_STYLESHEETS__['./pages/vmall/tpl/order-item.wxss']=[".",[1],"order-item{background:#fff;margin-bottom:",[0,24],";padding:0 0 0 ",[0,24],"}\n.",[1],"order-item:last-of-type{margin-bottom:",[0,0],"}\n.",[1],"order-item .",[1],"order-header{color:#ff5c46;font-size:",[0,32],";font-weight:500;height:",[0,86],";line-height:",[0,86],";padding-left:",[0,24],"}\n.",[1],"order-item .",[1],"orderType1{color:#999}\n.",[1],"order-item .",[1],"orderType2{color:#333}\n.",[1],"order-item .",[1],"orderType3{color:#ff5c46}\n.",[1],"order-item .",[1],"orderType4{color:#333}\n.",[1],"order-item .",[1],"orderType5{color:#999}\n.",[1],"order-item .",[1],"order-content{background:#fff}\n.",[1],"order-item .",[1],"order-content .",[1],"productItem{display:-webkit-flex;display:flex;-webkit-flex-direction:row;flex-direction:row;-webkit-flex-flow:nowrap;flex-flow:nowrap}\n.",[1],"order-item .",[1],"order-content .",[1],"productItem .",[1],"imageWrap{margin:",[0,20]," 0}\n.",[1],"order-item .",[1],"order-content .",[1],"productItem .",[1],"imageWrap wx-image{height:",[0,200],";width:",[0,200],"}\n.",[1],"order-item .",[1],"order-content .",[1],"productItem .",[1],"order-info{-webkit-align-content:flex-start;align-content:flex-start;color:#666;display:-webkit-flex;display:flex;-webkit-flex-flow:column nowrap;flex-flow:column nowrap;font-size:",[0,28],";-webkit-justify-content:space-between;justify-content:space-between;margin:",[0,33]," 0 0 ",[0,20],"}\n.",[1],"order-item .",[1],"order-content .",[1],"productItem .",[1],"order-info .",[1],"order-name{line-height:",[0,39],";max-width:",[0,480],";width:",[0,480],"}\n.",[1],"order-item .",[1],"order-content .",[1],"productItem .",[1],"order-info .",[1],"order-price{line-height:",[0,26],";margin-bottom:",[0,35],";text-align:left}\n.",[1],"order-item .",[1],"order-pay-price{color:#333;font-size:",[0,26],";height:",[0,90],";line-height:",[0,90],";padding-right:",[0,24],";text-align:right}\n.",[1],"order-item .",[1],"order-pay-price wx-view{display:inline}\n.",[1],"order-item .",[1],"order-pay-price .",[1],"pay-num{font-size:",[0,40],";font-weight:500;line-height:",[0,40],";margin-left:",[0,24],"}\n.",[1],"order-item .",[1],"order-pay-price .",[1],"pay-unit{line-height:",[0,26],";margin-left:",[0,8],"}\n",];
var setCssToHead = function(file, _xcInvalid, info) {
var Ca = {};
var css_id;
var info = info || {};
var _C = __COMMON_STYLESHEETS__
function makeup(file, opt) {
var _n = typeof(file) === "string";
if ( _n && Ca.hasOwnProperty(file)) return "";
if ( _n ) Ca[file] = 1;
var ex = _n ? _C[file] : file;
var res="";
for (var i = ex.length - 1; i >= 0; i--) {
var content = ex[i];
if (typeof(content) === "object")
{
var op = content[0];
if ( op == 0 )
res = transformRPX(content[1], opt.deviceWidth) + (window.__convertRpxToVw__ ? "vw" : "px") + res;
else if ( op == 1)
res = opt.suffix + res;
else if ( op == 2 )
res = makeup(content[1], opt) + res;
}
else
res = content + res
}
return res;
}
var styleSheetManager = window.__styleSheetManager2__
var rewritor = function(suffix, opt, style){
opt = opt || {};
suffix = suffix || "";
opt.suffix = suffix;
if ( opt.allowIllegalSelector != undefined && _xcInvalid != undefined )
{
if ( opt.allowIllegalSelector )
console.warn( "For developer:" + _xcInvalid );
else
{
console.error( _xcInvalid );
}
}
Ca={};
css = makeup(file, opt);
if (styleSheetManager) {
var key = (info.path || Math.random()) + ':' + suffix
if (!style) {
styleSheetManager.addItem(key, info.path);
window.__rpxRecalculatingFuncs__.push(function(size){
opt.deviceWidth = size.width;
rewritor(suffix, opt, true);
});
}
styleSheetManager.setCss(key, css);
return;
}
if ( !style )
{
var head = document.head || document.getElementsByTagName('head')[0];
style = document.createElement('style');
style.type = 'text/css';
style.setAttribute( "wxss:path", info.path );
head.appendChild(style);
window.__rpxRecalculatingFuncs__.push(function(size){
opt.deviceWidth = size.width;
rewritor(suffix, opt, style);
});
}
if (style.styleSheet) {
style.styleSheet.cssText = css;
} else {
if ( style.childNodes.length == 0 )
style.appendChild(document.createTextNode(css));
else
style.childNodes[0].nodeValue = css;
}
}
return rewritor;
}
setCssToHead(["[is\x3d\x22components/double-feed/index\x22]{display:-webkit-flex;display:flex;-webkit-flex:1;flex:1;-webkit-flex-direction:column;flex-direction:column}\n[is\x3d\x22pages/show/list/component/tab/index\x22]{box-sizing:border-box;-webkit-flex-shrink:0;flex-shrink:0;width:100%}\n",])();setCssToHead([],undefined,{path:"./pages/vmall/app.wxss"})();;__wxAppCode__['pages/vmall/tpl/order-item.wxss'] = setCssToHead([[2,"./pages/vmall/tpl/order-item.wxss"]],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./pages/vmall/tpl/order-item.wxss:1:1470)",{path:"./pages/vmall/tpl/order-item.wxss"});;}var __subPageFrameEndTime__=Date.now();__subPageFrameReady__('/pages/vmall/');