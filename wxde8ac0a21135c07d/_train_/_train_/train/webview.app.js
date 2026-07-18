var __globalThis=(typeof __vd_version_info__!=='undefined'&&typeof __vd_version_info__.globalThis!=='undefined')?__vd_version_info__.globalThis:window;var __webviewId__=__webviewId__;var __wxAppCode__= __wxAppCode__||{};var __subPageFrameReady__=__globalThis.__subPageFrameReady__||function(){};var __WXML_GLOBAL__=__WXML_GLOBAL__||{entrys:{},defines:{},modules:{},ops:[],wxs_nf_init:undefined,total_ops:0};var __subPageFrameStartTime__=Date.now();;/*v0.5vv_20211229_syb_scopedata*/__globalThis.__wcc_version__='v0.5vv_20211229_syb_scopedata';__globalThis.__wcc_version_info__={"customComponents":true,"fixZeroRpx":true,"propValueDeepCopy":false};
var $gwxc
var $gaic={}
var outerGlobal=typeof __globalThis==='undefined'?window:__globalThis;$gwx97=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx97 || [];
function gz$gwx97_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx97_1)return __WXML_GLOBAL__.ops_cached.$gwx97_1
__WXML_GLOBAL__.ops_cached.$gwx97_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'notice-tips'])
Z([3,'noticeTipsHandler'])
Z([a,[3,'notice-tips-content '],[[2,'?:'],[[7],[3,'isShowTips']],[1,'notice-tips-content-top'],[1,'']]])
Z([3,'tips-content-title'])
Z([a,[[6],[[7],[3,'tips']],[3,'title']]])
Z([[6],[[7],[3,'tips']],[3,'content']])
Z([3,'tips-content-info'])
Z([a,[3,' '],[[6],[[7],[3,'tips']],[3,'content']],[3,' ']])
Z(z[6])
Z([3,'content'])
Z([[6],[[7],[3,'tips']],[3,'contents']])
Z([3,'unique'])
Z([a,z[7][1],[[7],[3,'content']],z[7][1]])
Z([3,'order-detail-close'])
Z([3,'https://p0.meituan.net/travelcube/aa75ebb48c34e33f94a3e006a892b815507.png@46w_46h_80q'])
})(__WXML_GLOBAL__.ops_cached.$gwx97_1);return __WXML_GLOBAL__.ops_cached.$gwx97_1
}
__WXML_GLOBAL__.ops_set.$gwx97=z;
__WXML_GLOBAL__.ops_init.$gwx97=true;
var nv_require=function(){var nnm={"m_./train/pages/grab-submit/components/passenger/index.wxml:checkIsInclude":np_0,};var nom={};return function(n){if(n[0]==='p'&&n[1]==='_'&&f_[n.slice(2)])return f_[n.slice(2)];return function(){if(!nnm[n]) return undefined;try{if(!nom[n])nom[n]=nnm[n]();return nom[n];}catch(e){e.message=e.message.replace(/nv_/g,'');var tmp = e.stack.substring(0,e.stack.lastIndexOf(n));e.stack = tmp.substring(0,tmp.lastIndexOf('\n'));e.stack = e.stack.replace(/\snv_/g,' ');e.stack = $gstack(e.stack);e.stack += '\n    at ' + n.substring(2);console.error(e);}
}}}()
f_['./train/pages/grab-submit/components/passenger/index.wxml']={};
f_['./train/pages/grab-submit/components/passenger/index.wxml']['checkIsInclude'] =nv_require("m_./train/pages/grab-submit/components/passenger/index.wxml:checkIsInclude");
function np_0(){var nv_module={nv_exports:{}};var nv_check = (function (nv_arr,nv_item){var nv_i = 0;var nv_len = nv_arr.nv_length;for(;nv_i < nv_len;nv_i++){var nv_passenger = nv_arr[((nt_0=(nv_i),null==nt_0?undefined:'number'=== typeof nt_0?nt_0:"nv_"+nt_0))];if (nv_passenger.nv_passenger_type === nv_item.nv_passenger_type && nv_passenger.nv_passenger_id_no === nv_item.nv_passenger_id_no && nv_passenger.nv_passenger_name === nv_item.nv_passenger_name)return(true);};return(false)});var nv_passengerCardNoFormatting = (function (nv_passenger_id_no){if (nv_passenger_id_no && nv_passenger_id_no.nv_length === 18){var nv_firstStr = nv_passenger_id_no.nv_substring(0,4);var nv_secondStr = '***********';var nv_thirdStr = nv_passenger_id_no.nv_substring(15);return(nv_firstStr + nv_secondStr + nv_thirdStr)} else {return(nv_passenger_id_no)}});nv_module.nv_exports.nv_check = nv_check;nv_module.nv_exports.nv_passengerCardNoFormatting = nv_passengerCardNoFormatting;return nv_module.nv_exports;}

var x=['./train/pages/passenger/notice-tips/notice-tips.wxml'];d_[x[0]]={}
d_[x[0]]["notice-tips"]=function(e,s,r,gg){
var z=gz$gwx97_1()
var b=x[0]+':notice-tips'
r.wxVkey=b
gg.f=$gdc(f_["./train/pages/passenger/notice-tips/notice-tips.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_mz(z,'view',['bindtap',1,'class',1],[],e,s,gg)
var oD=_n('view')
_rz(z,oD,'class',3,e,s,gg)
var fE=_oz(z,4,e,s,gg)
_(oD,fE)
_(oB,oD)
var xC=_v()
_(oB,xC)
if(_oz(z,5,e,s,gg)){xC.wxVkey=1
var cF=_n('view')
_rz(z,cF,'class',6,e,s,gg)
var hG=_oz(z,7,e,s,gg)
_(cF,hG)
_(xC,cF)
}
else{xC.wxVkey=2
var oH=_n('view')
_rz(z,oH,'class',8,e,s,gg)
var cI=_v()
_(oH,cI)
var oJ=function(aL,lK,tM,gg){
var bO=_n('view')
var oP=_oz(z,12,aL,lK,gg)
_(bO,oP)
_(tM,bO)
return tM
}
cI.wxXCkey=2
_2z(z,10,oJ,e,s,gg,cI,'content','index','unique')
_(xC,oH)
}
var xQ=_mz(z,'image',['class',13,'src',1],[],e,s,gg)
_(oB,xQ)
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
var z=gz$gwx97_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx97";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||true)$gwx97();	if (__vd_version_info__.delayedGwx) __wxAppCode__['train/pages/passenger/notice-tips/notice-tips.wxml'] = [$gwx97, './train/pages/passenger/notice-tips/notice-tips.wxml'];else __wxAppCode__['train/pages/passenger/notice-tips/notice-tips.wxml'] = $gwx97( './train/pages/passenger/notice-tips/notice-tips.wxml' );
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
if (!__COMMON_STYLESHEETS__.hasOwnProperty('./train/pages/passenger/notice-tips/notice-tips.wxss'))__COMMON_STYLESHEETS__['./train/pages/passenger/notice-tips/notice-tips.wxss']=[".",[1],"notice-tips-content{background:#fff;height:100%;left:0;position:fixed;top:100%;transition:all .15s ease-in-out;width:100%;z-index:150}\n.",[1],"notice-tips-content .",[1],"tips-content-title{color:#000;font-size:",[0,34],";margin:",[0,48]," 0;text-align:center}\n.",[1],"notice-tips-content .",[1],"tips-content-info{color:#353535;font-size:",[0,30],";line-height:",[0,40],";padding:0 ",[0,32],"}\n.",[1],"notice-tips-content .",[1],"tips-content-info wx-view{margin:",[0,20]," 0}\n.",[1],"notice-tips-content .",[1],"order-detail-close{bottom:",[0,96],";display:block;height:",[0,44],";left:50%;margin-left:",[0,-22],";position:absolute;width:",[0,44],"}\n.",[1],"notice-tips-content-top{transform:translate(0,-100%)}\n",];if (!__COMMON_STYLESHEETS__.hasOwnProperty('./train/scss/base.wxss'))__COMMON_STYLESHEETS__['./train/scss/base.wxss']=["body,body{background-color:#f4f4f4;height:100%}\nwx-button{margin:0;padding:0}\nwx-button,wx-button:after,wx-image{border:0}\nwx-image{margin:0;padding:0;vertical-align:middle}\n.",[1],"checkbox-s{background:#fff;border:",[0,1]," solid #f24e4c;border-radius:",[0,4],";box-sizing:border-box;display:inline-block;height:",[0,30],";position:relative;width:",[0,30],"}\n.",[1],"checkbox-s:after{border-bottom:",[0,1]," solid #f24e4c;border-left:",[0,1]," solid #f24e4c;content:\x22\x22;display:inline-block;height:25%;left:0;position:absolute;top:0;transform:translate(50%,95%) rotate(-45deg);width:50%}\n.",[1],"checkbox-u-s{background:#fff;border:",[0,2]," solid #ccc;border-radius:",[0,4],";height:",[0,30],";width:",[0,30],"}\n.",[1],"checkbox-s-bg,.",[1],"checkbox-u-s{box-sizing:border-box;display:inline-block;position:relative}\n.",[1],"checkbox-s-bg{background:#f24e4c;border:",[0,1]," solid #fff;border-radius:",[0,6],";height:",[0,36],";width:",[0,36],"}\n.",[1],"checkbox-s-bg:after{border-bottom:",[0,1]," solid #fff;border-left:",[0,1]," solid #fff;content:\x22\x22;display:inline-block;height:25%;left:0;position:absolute;top:0;transform:translate(50%,95%) rotate(-45deg);width:50%}\n.",[1],"checkbox-u-s-bg{background:#fff}\n.",[1],"checkbox-no-s-bg,.",[1],"checkbox-u-s-bg{border:",[0,1]," solid #ccc;border-radius:",[0,4],";box-sizing:border-box;display:inline-block;height:",[0,36],";position:relative;width:",[0,36],"}\n.",[1],"checkbox-no-s-bg{background:#ddd}\n.",[1],"list-bar{align-items:center;background:#fff;color:#888;display:flex;font-size:",[0,30],";height:",[0,88],";line-height:",[0,88],";margin:",[0,20]," 0;padding:0 ",[0,32],"}\n.",[1],"angle-right:after{border-right:",[0,2]," solid #888;border-top:",[0,2]," solid #888;content:\x22\x22;display:block;float:right;height:",[0,14],";margin-left:",[0,8],";opacity:.7;position:relative;top:",[0,36],";transform:rotate(45deg);width:",[0,14],"}\n.",[1],"action-panel-mask{background:#000;height:100%;left:0;opacity:.5;position:fixed;top:0;width:100%;z-index:104}\n.",[1],"action-panel{background:#fff;bottom:0;box-sizing:border-box;left:0;position:fixed;transition:all .25s ease-in-out;width:100%;z-index:105}\n.",[1],"action-panel__hide{transform:translate(0,100%)}\n.",[1],"action-panel-hd{color:#888;font-size:",[0,32],";height:",[0,90],";line-height:",[0,90],";position:relative;text-align:center}\n.",[1],"action-panel-right{color:#b2b2b2;font-size:",[0,30],";height:100%;position:absolute;right:0;top:0;width:",[0,120],"}\n.",[1],"action-panel-footer{box-sizing:border-box;height:",[0,136],";padding-top:",[0,30],";position:relative}\n.",[1],"action-panel-button{background-color:#f24e4c;color:#fff;font-size:",[0,36],";margin:0 ",[0,32],"}\n.",[1],"hair-border:before{border:1px solid #eee;content:\x22\x22;display:block;height:200%;left:0;position:absolute;top:0;transform:scale(.5);transform-origin:left top;width:200%}\n.",[1],"hair-top:before{top:0}\n.",[1],"hair-bottom:after,.",[1],"hair-top:before{background-color:#eee;content:\x22\x22;display:block;height:",[0,1],";left:0;position:absolute;transform:scaleY(.5);transform-origin:left bottom;width:200%}\n.",[1],"hair-bottom:after{bottom:0}\n.",[1],"tc{text-align:center}\n.",[1],"train-tag{box-sizing:border-box;color:#ff7710;display:inline-block;font-size:",[0,24],";height:",[0,36],";line-height:",[0,36],";padding:0 ",[0,10],";position:relative}\n.",[1],"train-tag::after{border:",[0,2]," solid rgba(255,119,16,.6);border-radius:",[0,8],";box-sizing:border-box;content:\x22\x22;height:200%;left:0;position:absolute;top:0;transform:scale(.5);transform-origin:0 0;width:200%}\n@media (-webkit-min-device-pixel-ratio:1){.",[1],"train-tag::after{border-width:",[0,4],"}\n}@media (-webkit-min-device-pixel-ratio:2){.",[1],"train-tag::after{border-width:",[0,3],"}\n}@media (-webkit-min-device-pixel-ratio:3){.",[1],"train-tag::after{border-width:",[0,1],"}\n}.",[1],"breadcrumb + .",[1],"breadcrumb::before{color:#ccc;content:\x22/\x22}\n.",[1],"layout-flex{align-items:center;display:flex;flex-direction:row}\n.",[1],"layout-flex.",[1],"vertical{flex-direction:column}\n.",[1],"layout-flex.",[1],"center{justify-content:center}\n.",[1],"layout-flex-fill{flex:1}\nbody{--active-color:#ff9a14}\n.",[1],"full-page{box-sizing:border-box;display:flex;flex-direction:column;height:100%;padding-bottom:0;padding-top:constant(safe-area-inset-top);position:relative}\n.",[1],"full-page.",[1],"bg{background-color:#f5f5f5}\n.",[1],"scroll-box{flex:1;overflow-y:scroll;position:relative}\n.",[1],"scroll-box.",[1],"no-scroll{overflow:hidden}\n.",[1],"t-cell{align-items:center;background:#fff;box-sizing:border-box;display:flex;font-size:",[0,30],";height:",[0,98],";margin-top:",[0,20],";padding:0 ",[0,30],";position:relative}\n.",[1],"t-cell::before{border:",[0,1]," solid #e6e6e6;content:\x22\x22;height:200%;left:0;pointer-events:none;position:absolute;top:0;transform:scale(.5);transform-origin:0 0;width:200%}\n.",[1],"t-cell .",[1],"t-cell-icon{color:#999;width:",[0,62],"}\n.",[1],"t-cell .",[1],"t-cell-label{color:#999;width:",[0,160],"}\n.",[1],"t-cell .",[1],"t-cell-fill{color:#333;flex:1}\n.",[1],"t-cell.",[1],"link{padding-right:",[0,56],";position:relative}\n.",[1],"t-cell.",[1],"link::after{border-bottom:",[0,2]," solid #b2b2b2;border-right:",[0,2]," solid #b2b2b2;content:\x22\x22;display:block;height:",[0,16],";position:absolute;right:",[0,30],";top:50%;transform:translateY(-75%) rotate(-45deg);transform-origin:75% 75%;transition-duration:.3s;width:",[0,16],"}\n.",[1],"t-cell.",[1],"link-white:after{border-bottom-color:#fff;border-right-color:#fff}\n.",[1],"t-cell.",[1],"link-up:after{transform:translateY(-75%) rotate(-135deg)}\n.",[1],"t-cell.",[1],"link-down:after{transform:translateY(-75%) rotate(45deg)}\n.",[1],"t-mask{background:rgba(0,0,0,.7);bottom:0;left:0;position:fixed;right:0;top:0;transition:all .3s ease;z-index:101}\n.",[1],"t-mask.",[1],"train-fade-transition{opacity:1}\n.",[1],"t-mask.",[1],"train-fade-enter,.",[1],"t-mask.",[1],"train-fade-leave{opacity:0}\n.",[1],"t-popup-container{background-color:#fff;bottom:0;color:#333;display:flex;flex-direction:column;font-size:",[0,30],";left:0;overflow:hidden;position:fixed;right:0;z-index:102}\n.",[1],"text-overflow{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n",];if (!__COMMON_STYLESHEETS__.hasOwnProperty('./train/scss/fonts/iconfont.wxss'))__COMMON_STYLESHEETS__['./train/scss/fonts/iconfont.wxss']=["@font-face{font-family:iconfont;font-style:normal;font-weight:400;src:url(iconfont.eot-do-not-use-local-path-./train/scss/fonts/iconfont.wxss\x261\x2671)}\n@font-face{font-display:swap;font-family:iconfont;font-style:normal;font-weight:400;src:url(\x22data:font/woff2;charset\x3dutf-8;base64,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\x3d\x3d\x22) format(\x22woff2\x22)}\n.",[1],"iconfont{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;font-family:iconfont!important;font-size:16px;font-style:normal}\n.",[1],"icon-Check:before{content:\x22\\e601\x22}\n.",[1],"icon-BackChevron:before{content:\x22\\e602\x22}\n.",[1],"icon-jqqd:before{content:\x22\\e603\x22}\n.",[1],"icon-icon-qichexinghao:before{content:\x22\\e604\x22}\n.",[1],"icon-icon-qichepiaolianxian:before{content:\x22\\e605\x22}\n.",[1],"icon-Path:before{content:\x22\\e606\x22}\n.",[1],"icon-chaopiao:before{content:\x22\\e607\x22}\n.",[1],"icon-daizhifux:before{content:\x22\\e608\x22}\n.",[1],"icon-chupiaozhongx:before{content:\x22\\e609\x22}\n.",[1],"icon-chupiaochenggong:before{content:\x22\\e60b\x22}\n.",[1],"icon-checibeijingqipaox:before{content:\x22\\e60c\x22}\n.",[1],"icon-gouxuanx:before{content:\x22\\e60d\x22}\n.",[1],"icon-kanjian:before{content:\x22\\e60e\x22}\n.",[1],"icon-jisuchupiao:before{content:\x22\\e60f\x22}\n.",[1],"icon-jiasubaotongzhi:before{content:\x22\\e610\x22}\n.",[1],"icon-liebiaoyegouxuanx:before{content:\x22\\e611\x22}\n.",[1],"icon-qiangpiaoshibai:before{content:\x22\\e612\x22}\n.",[1],"icon-liebiaoyechangjiantoux:before{content:\x22\\e613\x22}\n.",[1],"icon-mima:before{content:\x22\\e614\x22}\n.",[1],"icon-qingkong:before{content:\x22\\e615\x22}\n.",[1],"icon-quxiaoshibaideng:before{content:\x22\\e616\x22}\n.",[1],"icon-shouji:before{content:\x22\\e617\x22}\n.",[1],"icon-shaixuanx:before{content:\x22\\e618\x22}\n.",[1],"icon-shuomingx:before{content:\x22\\e619\x22}\n.",[1],"icon-tianjia:before{content:\x22\\e61a\x22}\n.",[1],"icon-weigouxuanx:before{content:\x22\\e61b\x22}\n.",[1],"icon-xuanze:before{content:\x22\\e61c\x22}\n.",[1],"icon-tongzhi:before{content:\x22\\e61d\x22}\n.",[1],"icon-tuigaiwuyou:before{content:\x22\\e61e\x22}\n.",[1],"icon-weixintixing:before{content:\x22\\e61f\x22}\n.",[1],"icon-yanjing:before{content:\x22\\e620\x22}\n.",[1],"icon-yifache:before{content:\x22\\e621\x22}\n.",[1],"icon-zhifuchaoshi:before{content:\x22\\e622\x22}\n.",[1],"icon-zhinengtuijiandianzhuangtux:before{content:\x22\\e623\x22}\n.",[1],"icon-Delete:before{content:\x22\\e624\x22}\n.",[1],"icon-Path1:before{content:\x22\\e625\x22}\n.",[1],"icon-CombinedShape:before{content:\x22\\e626\x22}\n.",[1],"icon-BackChevron1:before{content:\x22\\e627\x22}\n.",[1],"icon-Contacts:before{content:\x22\\e628\x22}\n.",[1],"icon-ttk_ticketbooking_pa:before{content:\x22\\e629\x22}\n.",[1],"icon-train:before{content:\x22\\e62a\x22}\n.",[1],"icon-weigouxuanx-disable:before{content:\x22\\e62c\x22}\n.",[1],"icon-gouxuankuang:before{content:\x22\\e60a\x22}\n.",[1],"icon-juan:before{content:\x22\\e62b\x22}\n.",[1],"icon-liwu:before{content:\x22\\e62d\x22}\n.",[1],"icon-huochetou:before{content:\x22\\e62e\x22}\n.",[1],"icon-shuoming:before{content:\x22\\e62f\x22}\n.",[1],"icon-zhuanzhe:before{content:\x22\\e630\x22}\n",];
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
setCssToHead(["[is\x3d\x22components/badge-img/index\x22]{width:100%}\n[is\x3d\x22components/badge/badge\x22]{width:100%}\n[is\x3d\x22food/pages/mt/npm/_hfe/max-lifecycle_5.0.1/lib/miniapp-wechat/index\x22]{align-content:flex-start;border:0 solid #000;box-sizing:border-box;display:flex;flex-direction:column;flex-shrink:0;margin:0;min-width:0;padding:0;position:relative}\n[is\x3d\x22food/pages/mt/npm/_max/mbc-sensor_0.0.5/lib/miniapp-wechat/index\x22]{align-content:flex-start;border:0 solid #000;box-sizing:border-box;display:flex;flex-direction:column;flex-shrink:0;margin:0;min-width:0;padding:0;position:relative}\n[is\x3d\x22food2/pages/npm/_hfe/max-image_4.0.5-beta.12/lib/miniapp-wechat/index\x22]{font-size:0}\n[is\x3d\x22food2/pages/npm/_hfe/max-imagebackground_4.0.2/lib/miniapp-wechat/index\x22]{-webkit-box-align:stretch;-webkit-box-direction:normal;-webkit-box-orient:vertical;align-items:stretch;border:0 solid #000;box-sizing:border-box;display:flex;flex-basis:auto;flex-direction:column;flex-shrink:0;margin:0;min-height:0;min-width:0;padding:0;z-index:0}\n[is\x3d\x22food2/pages/npm/_max/leez-invalid-state_2.3.37/npm/_hfe/max-image/lib/miniapp-wechat/index\x22]{font-size:0}\n[is\x3d\x22food2/pages/npm/_max/mbc-animate-view_0.0.7/lib/miniapp-wechat/index\x22]{align-content:flex-start;border:0 solid #000;box-sizing:border-box;display:flex;flex-direction:column;flex-shrink:0;margin:0;min-width:0;padding:0;position:relative}\n[is\x3d\x22food2/pages/npm/_max/mbc-pan-view_1.0.0/lib/miniapp-wechat/index\x22]{align-content:flex-start;border:0 solid #000;box-sizing:border-box;display:flex;flex-direction:column;flex-shrink:0;margin:0;min-width:0;padding:0;position:relative}\n[is\x3d\x22food2/pages/npm/_max/mbc-scrollpicker_2.0.0/lib/miniapp-wechat/index\x22]{align-content:flex-start;border:0 solid #000;box-sizing:border-box;display:flex;flex-direction:column;flex-shrink:0;margin:0;min-width:0;padding:0;position:relative}\n[is\x3d\x22food2/pages/npm/_max/mbc-sensor_0.0.5/lib/miniapp-wechat/index\x22]{align-content:flex-start;border:0 solid #000;box-sizing:border-box;display:flex;flex-direction:column;flex-shrink:0;margin:0;min-width:0;padding:0;position:relative}\n[is\x3d\x22food2/pages/npm/_meishi/filter_0.1.35/npm/_hfe/max-image/lib/miniapp-wechat/index\x22]{font-size:0}\n[is\x3d\x22food2/pages/npm/_meishi/smart-tag_0.1.5/npm/_hfe/max-image/lib/miniapp-wechat/index\x22]{font-size:0}\n[is\x3d\x22food2/pages/npm/_meishi/star_1.0.7/npm/_hfe/max-image/lib/miniapp-wechat/index\x22]{font-size:0}\n[is\x3d\x22food3/pages/npm/_max/mbc-sensor_0.0.5/lib/miniapp-wechat/index\x22]{align-content:flex-start;border:0 solid #000;box-sizing:border-box;display:flex;flex-direction:column;flex-shrink:0;margin:0;min-width:0;padding:0;position:relative}\n[is\x3d\x22gcpoi-skyline/npm/@hfe/max-image/lib/miniapp-wechat/index\x22]{font-size:0}\n[is\x3d\x22gnc/npm/@hfe/max-image/lib/miniapp-wechat/index\x22]{font-size:0}\n[is\x3d\x22gnc/npm/@max/mbc-animate-view/lib/miniapp-wechat/index\x22]{align-content:flex-start;border:0 solid #000;box-sizing:border-box;display:flex;flex-direction:column;flex-shrink:0;margin:0;min-width:0;padding:0;position:relative}\n[is\x3d\x22gnc/npm/@max/mbc-scrollpicker/lib/miniapp-wechat/index\x22]{align-content:flex-start;border:0 solid #000;box-sizing:border-box;display:flex;flex-direction:column;flex-shrink:0;margin:0;min-width:0;padding:0;position:relative}\n[is\x3d\x22gnc/npm/@max/mbc-sensor/lib/miniapp-wechat/index\x22]{align-content:flex-start;border:0 solid #000;box-sizing:border-box;display:flex;flex-direction:column;flex-shrink:0;margin:0;min-width:0;padding:0;position:relative}\n[is\x3d\x22max-base/npm/_hfe/max-imagebackground/lib/miniapp-wechat/index\x22]{-webkit-box-align:stretch;-webkit-box-direction:normal;-webkit-box-orient:vertical;align-items:stretch;border:0 solid #000;box-sizing:border-box;display:flex;flex-basis:auto;flex-direction:column;flex-shrink:0;margin:0;min-height:0;min-width:0;padding:0;z-index:0}\n[is\x3d\x22max-base/npm/_max/mbc-sensor/lib/miniapp-wechat/index\x22]{align-content:flex-start;border:0 solid #000;box-sizing:border-box;display:flex;flex-direction:column;flex-shrink:0;margin:0;min-width:0;padding:0;position:relative}\n[is\x3d\x22mc-one-base/react-native/MRNComponents/ActivityIndicator/index\x22]{align-items:center;display:flex;justify-content:center}\n[is\x3d\x22oversea-hotel/pages/npm/_max/mbc-animate-view_0.0.3/lib/miniapp-wechat/index\x22]{align-content:flex-start;border:0 solid #000;box-sizing:border-box;display:flex;flex-direction:column;flex-shrink:0;margin:0;min-width:0;padding:0;position:relative}\n[is\x3d\x22oversea-hotel/pages/npm/_max/mbc-sensor_0.0.6/lib/miniapp-wechat/index\x22]{align-content:flex-start;border:0 solid #000;box-sizing:border-box;display:flex;flex-direction:column;flex-shrink:0;margin:0;min-width:0;padding:0;position:relative}\n[is\x3d\x22pepper/components/loading/loading\x22]{width:100%}\n[is\x3d\x22pepper/pages/goodDetail/components/parser/parser\x22]{-webkit-overflow-scrolling:touch;display:block;overflow:auto}\n[is\x3d\x22pepper/pages/goodDetail/components/parser/trees/trees\x22]{display:inline}\n[is\x3d\x22shangou/npm/r2x/module-container/lib/container/index\x22]{position:relative}\n[is\x3d\x22shangou/sub-trade/restaurant/sg-scroll-view/sg-scroll-view\x22]{display:block;overflow:hidden;position:relative}\n[is\x3d\x22sub_medicine2/medicine2/pages/wmp/drug-poi/scroll-view/scroll-view\x22]{display:block;overflow:hidden;position:relative}\n[is\x3d\x22ticketMaxLanding/components/calendar/Components/CalendarCell\x22]{height:100%;width:100%}\n[is\x3d\x22ticketMaxLanding/npm/_hfe/max-imagebackground/lib/miniapp-wechat/index\x22]{-webkit-box-align:stretch;-webkit-box-direction:normal;-webkit-box-orient:vertical;align-items:stretch;border:0 solid #000;box-sizing:border-box;display:flex;flex-basis:auto;flex-direction:column;flex-shrink:0;margin:0;min-height:0;min-width:0;padding:0;z-index:0}\n[is\x3d\x22ticketMaxLanding/npm/_max/mbc-sensor/lib/miniapp-wechat/index\x22]{align-content:flex-start;border:0 solid #000;box-sizing:border-box;display:flex;flex-direction:column;flex-shrink:0;margin:0;min-width:0;padding:0;position:relative}\n[is\x3d\x22ticketOrderDetail/npm/_hfe/max-image_4.1.0/lib/miniapp-wechat/index\x22]{font-size:0}\n[is\x3d\x22ticketOrderDetail/npm/_hfe/max-imagebackground_4.0.2/lib/miniapp-wechat/index\x22]{-webkit-box-align:stretch;-webkit-box-direction:normal;-webkit-box-orient:vertical;align-items:stretch;border:0 solid #000;box-sizing:border-box;display:flex;flex-basis:auto;flex-direction:column;flex-shrink:0;margin:0;min-height:0;min-width:0;padding:0;z-index:0}\n[is\x3d\x22ticketOrderDetail/npm/_max/mbc-sensor_0.0.5/lib/miniapp-wechat/index\x22]{align-content:flex-start;border:0 solid #000;box-sizing:border-box;display:flex;flex-direction:column;flex-shrink:0;margin:0;min-width:0;padding:0;position:relative}\n[is\x3d\x22ugc/pages/meituan/max/npm/_max/leez-image_2.5.5/npm/_hfe/max-image/lib/miniapp-wechat/index\x22]{font-size:0}\n[is\x3d\x22ugc/pages/meituan/max/npm/_max/leez-loading-icon_2.5.5/npm/_hfe/max-image/lib/miniapp-wechat/index\x22]{font-size:0}\n[is\x3d\x22ugc/pages/meituan/max/npm/_max/mbc-sensor_0.0.5/lib/miniapp-wechat/index\x22]{align-content:flex-start;border:0 solid #000;box-sizing:border-box;display:flex;flex-direction:column;flex-shrink:0;margin:0;min-width:0;padding:0;position:relative}\n[is\x3d\x22waimai-mt-sub-1/packages/restaurant/restaurant/mach_pro_waimai_restaurant_food_list_page/custom-component/components/list\x22]{height:100%;width:100%}\n[is\x3d\x22waimai-mt-sub-3/packages/machpro-restaurant-template/mach_pro_waimai_restaurant_combo_page_general/custom-component/components/list\x22]{height:100%;width:100%}\n[is\x3d\x22waimai-mt-sub-3/packages/machpro-restaurant-template/mach_pro_waimai_restaurant_shop_cart_main/custom-component/components/list\x22]{height:100%;width:100%}\n[is\x3d\x22waimai-mt-sub-6/packages/index/channel-page/poilist-recycle-view/recycle-item\x22]{display:inline-block}\n[is\x3d\x22waimai-mt-sub-6/packages/index/channel-page/poilist-recycle-view/recycle-view\x22]{display:block;width:100%}\n[is\x3d\x22waimai-mt/npm/r2x/module-container1_5_2/lib/container/index\x22]{position:relative}\n[is\x3d\x22waimai-mt/pages/index/components/mt-back/mt-back\x22]{-webkit-box-flex:0;-webkit-flex:0 0 auto;flex:0 0 auto}\n[is\x3d\x22zhenguo/components/miniprogram-recycle-view/recycle-item\x22]{display:inline-block}\n[is\x3d\x22zhenguo/components/miniprogram-recycle-view/recycle-view\x22]{display:block;width:100%}\n[is\x3d\x22zhenguo/subpackage/products/search/components/cities\x22]{height:100%}\n[is\x3d\x22zhenguo/subpackage/products/search/components/keyword\x22]{height:100%}\n",])();setCssToHead([],undefined,{path:"./train/app.wxss"})();;__wxAppCode__['train/pages/passenger/notice-tips/notice-tips.wxss'] = setCssToHead([[2,"./train/pages/passenger/notice-tips/notice-tips.wxss"]],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./train/pages/passenger/notice-tips/notice-tips.wxss:1:381)",{path:"./train/pages/passenger/notice-tips/notice-tips.wxss"});;}var __subPageFrameEndTime__=Date.now();__subPageFrameReady__('/train/');