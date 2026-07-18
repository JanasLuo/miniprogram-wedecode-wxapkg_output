var __globalThis=(typeof __vd_version_info__!=='undefined'&&typeof __vd_version_info__.globalThis!=='undefined')?__vd_version_info__.globalThis:window;var __webviewId__=__webviewId__;var __wxAppCode__= __wxAppCode__||{};var __subPageFrameReady__=__globalThis.__subPageFrameReady__||function(){};var __WXML_GLOBAL__=__WXML_GLOBAL__||{entrys:{},defines:{},modules:{},ops:[],wxs_nf_init:undefined,total_ops:0};var __subPageFrameStartTime__=Date.now();;/*v0.5vv_20211229_syb_scopedata*/__globalThis.__wcc_version__='v0.5vv_20211229_syb_scopedata';__globalThis.__wcc_version_info__={"customComponents":true,"fixZeroRpx":true,"propValueDeepCopy":false};
var $gwxc
var $gaic={}
var outerGlobal=typeof __globalThis==='undefined'?window:__globalThis;$gwx48=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx48 || [];
__WXML_GLOBAL__.ops_set.$gwx48=z;
__WXML_GLOBAL__.ops_init.$gwx48=true;
var nv_require=function(){var nnm={"p_./pages/wallet/myWallet/index.wxs":np_0,};var nom={};return function(n){if(n[0]==='p'&&n[1]==='_'&&f_[n.slice(2)])return f_[n.slice(2)];return function(){if(!nnm[n]) return undefined;try{if(!nom[n])nom[n]=nnm[n]();return nom[n];}catch(e){e.message=e.message.replace(/nv_/g,'');var tmp = e.stack.substring(0,e.stack.lastIndexOf(n));e.stack = tmp.substring(0,tmp.lastIndexOf('\n'));e.stack = e.stack.replace(/\snv_/g,' ');e.stack = $gstack(e.stack);e.stack += '\n    at ' + n.substring(2);console.error(e);}
}}}()
f_['./pages/wallet/myWallet/index.wxml']={};
f_['./pages/wallet/myWallet/index.wxml']['filter'] =f_['./pages/wallet/myWallet/index.wxs'] || nv_require("p_./pages/wallet/myWallet/index.wxs");
f_['./pages/wallet/myWallet/index.wxml']['filter']();

f_['./pages/wallet/myWallet/index.wxs'] = nv_require("p_./pages/wallet/myWallet/index.wxs");
function np_0(){var nv_module={nv_exports:{}};function nv_formatMoney(nv_money){var nv_formatString = nv_money.nv_replace(nv_getRegExp('{'),"").nv_replace(nv_getRegExp('}'),"") || '0.00';nv_console.nv_log(nv_formatString,'\x3e\x3e\x3e');return(nv_formatString)};nv_module.nv_exports = ({nv_formatMoney:nv_formatMoney,});return nv_module.nv_exports;}

var x=[];if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx48";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||true)$gwx48();;var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){var BASE_DEVICE_WIDTH = 750;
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
if (!__COMMON_STYLESHEETS__.hasOwnProperty('./pages/wallet/setrealname/index.wxss'))__COMMON_STYLESHEETS__['./pages/wallet/setrealname/index.wxss']=["body{background-color:#fff}\n.",[1],"wrapbox{padding:",[0,32],"}\n.",[1],"box-header{height:",[0,216],";line-height:",[0,30],";padding-top:",[0,20],"}\n.",[1],"boxheader-h1{font-size:",[0,42],";font-weight:700}\n.",[1],"boxheader-h2{color:#666;font-size:",[0,30],"}\n.",[1],"inputitem{border:none!important;display:block;height:",[0,76],";margin-bottom:",[0,30],";position:relative;width:100%}\n.",[1],"labelitem{height:",[0,76],";margin-bottom:",[0,60],"}\n.",[1],"inputitem:last-child{margin-bottom:",[0,20],"}\n.",[1],"inputname-box{color:#ccc;font-size:",[0,34],";left:0;position:absolute;top:",[0,8],";transition:all .15s ease-in-out;z-index:-1}\n.",[1],"input-tiptxt{font-size:",[0,28],";padding-left:",[0,12],"}\n.",[1],"police-input{border-bottom:",[0,1]," solid #e0e0e0;font-size:",[0,34],";height:",[0,26],";padding:",[0,12]," 0}\n.",[1],"input-focused,.",[1],"input-focused .",[1],"police-input{border-bottom:",[0,3]," solid #dadada}\n.",[1],"input-focused + .",[1],"inputname-box,.",[1],"input-focused\x3e.",[1],"inputname-box{color:#999;font-size:",[0,26],";top:",[0,-30],"}\n.",[1],"inputname-title{color:#999;font-size:",[0,26],"}\n.",[1],"inputname-value{border-bottom:",[0,1]," solid #e0e0e0;font-size:",[0,34],";padding-bottom:",[0,10],"}\n.",[1],"id_wrapper{display:flex;flex-direction:row;justify-content:space-between}\n.",[1],"id_qa{height:",[0,34],";width:",[0,34],"}\n.",[1],"active-input{left:0;overflow:hidden;padding-top:",[0,26],";position:absolute;top:0;width:100%;z-index:19}\n.",[1],"cbinput-active{margin-left:",[0,-100],";opacity:0;width:",[0,10],";z-index:-1}\n.",[1],"cbinput-holder{color:#ccc;font-size:",[0,36],";font-weight:400}\n.",[1],"agreement-wrap{color:#999;font-size:",[0,24],"}\n.",[1],"agreement-radio{transform:scale(.7)}\n.",[1],"agreement{color:#0086f6}\n.",[1],"boxform-btnbox{padding-top:",[0,20],"}\n.",[1],"boxform-btn{background-color:#eee;border:none;color:#999;font-size:",[0,34],";outline:none}\n.",[1],"boxform-enbtn{background-color:#0086f6;color:#fff}\n.",[1],"box-returnbtns{padding-top:",[0,20],"}\n.",[1],"box-returnbtn{background-color:#fff;color:#0086f6;font-size:",[0,30],"}\n.",[1],"box-returnbtn::after,.",[1],"boxform-btn::after,.",[1],"pay-modal-button::after{border:none}\n.",[1],"pay-modal-mask{background-color:rgba(0,0,0,.6);height:100%;left:0;position:fixed;top:0;width:100%;z-index:1000}\n.",[1],"pay-modal{box-sizing:border-box;left:50%;padding:0 ",[0,40],";position:fixed;top:50%;transform:translate(-50%,-50%);width:100%;z-index:1001}\n.",[1],"pay-modal-content{word-wrap:break-word;background-color:#fff;border-radius:",[0,10],";color:#999;font-size:",[0,36],";overflow:hidden;position:relative;word-break:break-all}\n.",[1],"pay-modal-body{padding:",[0,20],"}\n.",[1],"p-modal-body-wx{color:#000;height:100px;line-height:80px;text-align:center}\n.",[1],"pay-modal-btnwrap{border-top:1px solid #c3bdb8;display:flex}\n.",[1],"pay-modal-btnbox{flex:1}\n.",[1],"pay-modal-btnbox:first-child{border-right:1px solid #c3bdb8}\n.",[1],"pay-modal-button{background-color:#fff;border-radius:0;color:#007ecc}\n.",[1],"wc_icon1,.",[1],"wc_icon2{background:url(http://pic.c-ctrip.com/picaresonline/h5paymentsdk/smallprogram/img/realok.b2af1a58.png) 0 0 no-repeat;background-size:160px 160px;display:block;height:160px;margin:40px auto 20px;width:160px}\n.",[1],"wc_icon1{background-size:100%;height:100px;width:134px}\n.",[1],"wc_icon2{background-image:url(http://pic.c-ctrip.com/picaresonline/fncmobilewallet/fncmobilewallet/webcat/wc_icon02.c4c7f9fa.png)}\n.",[1],"wc_txt1{color:#32465b;font-size:18px;font-weight:700;padding:25px 0 10px}\n.",[1],"wc_btn1,.",[1],"wc_btn2,.",[1],"wc_txt1{display:block;text-align:center}\n.",[1],"wc_btn1,.",[1],"wc_btn2{background-color:#feb14b;border-radius:24px;color:#fff;font-size:22px;height:48px;line-height:48px;margin:0 6%}\n.",[1],"wc_btn2{background:#fff;border:2px solid #feb14b;border-radius:22px;color:#fe8a09;height:44px;line-height:44px;margin-top:15px}\n.",[1],"re_tit1,.",[1],"re_tit2{background-image:linear-gradient(0deg,#e0f1fb 3%,#f3fcfb);height:167px;position:relative}\n.",[1],"re_tit2{height:115px;margin-bottom:25px}\n.",[1],"re_img1,.",[1],"re_img2{background:url(http://pic.c-ctrip.com/picaresonline/fncmobilewallet/fncmobilewallet/webcat/img2.d3d21d53.png);background-size:100% 100%;display:block;height:112px;margin-left:35px;width:120px}\n.",[1],"re_img2{background-image:url(http://pic.c-ctrip.com/picaresonline/fncmobilewallet/fncmobilewallet/webcat/img1.0c0851aa.png);height:125px;margin-left:4%;width:112px}\n.",[1],"re_tit1 wx-text,.",[1],"re_tit2 wx-text{color:#425569;font-size:22px;font-weight:400;left:45%;position:absolute;top:45px}\n.",[1],"re_tit2 wx-text{font-size:20px;left:38%}\n.",[1],"re_list1{background-color:#fff;border-radius:10px;box-shadow:0 4px 30px 0 rgba(145,212,241,.57);color:#425569;font-size:18px;height:80px;list-style:none;margin:-56px 25px 30px;padding:16px 0;position:relative}\n.",[1],"re_list1 wx-view{font-size:",[0,34],";font-weight:700;height:40px;line-height:40px;padding:0 ",[0,12],"}\n.",[1],"re_list1 wx-view wx-text{color:#748dae;display:inline-block;font-weight:400;padding-right:25px;text-align:right;width:80px}\n.",[1],"re_list2{list-style:none;margin:0 25px}\n.",[1],"re_list2 wx-view{color:#425569;font-size:14px;margin-bottom:15px;padding-left:50px;position:relative}\n.",[1],"re_list2 wx-view wx-text{display:block;font-size:18px;font-weight:700;padding-bottom:5px}\n.",[1],"re_list2 wx-view .",[1],"re_txt01{display:inline;font-size:14px;font-weight:700;padding-bottom:0}\n.",[1],"re_list2 wx-view wx-icon{background:url(http://pic.c-ctrip.com/picaresonline/fncmobilewallet/fncmobilewallet/webcat/icon_01.1b0a1f53.png) 0 0 no-repeat;background-size:100% 100%;height:36px;left:0;position:absolute;top:0;width:30px}\n.",[1],"re_list2 wx-view .",[1],"re_icon2{background-image:url(http://pic.c-ctrip.com/picaresonline/fncmobilewallet/fncmobilewallet/webcat/icon_02.2a66b48e.png)}\n.",[1],"realname-imgbox{padding-top:",[0,200],";text-align:center}\n.",[1],"realname-imgbox_img{height:",[0,340],";width:",[0,340],"}\n.",[1],"realname-imgbox_txt{color:#333;font-size:",[0,34],";height:",[0,46],";line-height:",[0,46],";padding:",[0,20]," 0}\n.",[1],"realname-desc{color:#666;font-size:",[0,26],";line-height:",[0,38],";padding:0 ",[0,32],"}\n.",[1],"realname-button{padding-top:",[0,56],"}\n.",[1],"fail-backbutton{background:#0086f6;border-radius:",[0,12]," ",[0,12]," ",[0,12]," ",[0,12],";color:#fff;font-size:",[0,34],";height:",[0,88],";line-height:",[0,88],";outline:none;text-align:center;width:",[0,250],"}\n.",[1],"re_infobox{color:#32465b;font-size:12px;line-height:26px;padding-bottom:",[0,50],";text-align:center}\n.",[1],"modify_realname_tips{bottom:",[0,60],";color:#0086f6;font-size:",[0,28],";position:fixed;text-align:center;width:100%}\n",];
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
setCssToHead([])();setCssToHead([],undefined,{path:"./pages/wallet/app.wxss"})();;;}var __subPageFrameEndTime__=Date.now();__subPageFrameReady__('/pages/wallet/');