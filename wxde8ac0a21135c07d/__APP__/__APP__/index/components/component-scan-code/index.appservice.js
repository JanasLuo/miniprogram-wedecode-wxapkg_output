$gwx_XC_16=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
if(typeof global==='undefined'){if (typeof __GWX_GLOBAL__==='undefined')global={};else global=__GWX_GLOBAL__;}if(typeof __WXML_GLOBAL__ === 'undefined') {__WXML_GLOBAL__={};
}__WXML_GLOBAL__.modules = __WXML_GLOBAL__.modules || {};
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_16 || [];
function gz$gwx_XC_16_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_16_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_16_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_16_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'handleScanCode'])
Z([3,'icon-image'])
Z([[7],[3,'iconUrl']])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_16_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_16_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_16=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_16=true;
var x=['./index/components/component-scan-code/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_16_1()
var h3G=_mz(z,'image',['catchtap',0,'class',1,'src',1],[],e,s,gg)
_(r,h3G)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_16";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_16();	if (__vd_version_info__.delayedGwx) __wxAppCode__['index/components/component-scan-code/index.wxml'] = [$gwx_XC_16, './index/components/component-scan-code/index.wxml'];else __wxAppCode__['index/components/component-scan-code/index.wxml'] = $gwx_XC_16( './index/components/component-scan-code/index.wxml' );
	;__wxRoute = "index/components/component-scan-code/index";__wxRouteBegin = true;__wxAppCurrentFile__="index/components/component-scan-code/index.js";define("index/components/component-scan-code/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../../@babel/runtime/helpers/Arrayincludes");var e=require("../../../@babel/runtime/helpers/slicedToArray");require("../../../@babel/runtime/helpers/Objectentries");var t=require("../../../utils/find-page.js"),n=require("../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("index",{privacyMode:!0,monitorMode:!0}),a=require("../../../npm/@analytics/wechat-sdk/lib/index.js"),i={"http://i.meituan.com/wrapapi/qrcode/":"index/pages/qrcode/qrcode","https://apimobile.meituan.com/qrcode/rebate?code":"/food/pages/mt/transitpage/index?useRebateApi=1","https://api.mobile.meituan.com/qrcode/rebate?code":"/food/pages/mt/transitpage/index?useRebateApi=1","http://www.mobike.com/download/app.html?b":"mobike/pages/unlock_confirm/index","https://bike.meituan.com/mtbike/multichannel_qr/":"mobike/pages/web/index","https://i.meituan.com/awp/hfe/block/multichannel_qr/":"mobike/pages/web/index","https://i.meituan.com/awp/hfe/block/index.html?cube_h=multichannel_qr":"mobike/pages/web/index","https://cube.meituan.com/cube/block/multichannel_qr/":"mobike/pages/web/index","https://wx-shangou.meituan.com/static/meituan/sgindex":"shangou/pages/index/index","https://dache.meituan.com/ent/dache/home":"dache/pages/home/index"};Component({properties:{iconUrl:{type:String,value:"https://p0.meituan.net/travelcube/3c62f1729568b511239004dfab0621d21156.png"}},data:{},lifetimes:{attached:function(){this.curCompInstance=(0,t.findPage)(this)}},pageLifetimes:{show:function(){a.moduleView("b_group_lm7kzczk_mv",{},{cid:"c_qan50600"})}},methods:{handleScanCode:function(){var e=this;this.checkNetworkStatus().then((function(){n.scanCode({success:function(t){var n=t||{},a=n.result,i=n.scanType,o=n.path;e.handleScanSuccess(i,a,o)},fail:function(t){"scanCode:fail cancel"!==(t||{}).errMsg&&e.showToast()}})})).catch((function(){e.showToast("当前网络不可用")})),a.setTagWithCtx(this.curCompInstance,"group",{c_qan50600:{bid:"b_group_lm7kzczk_mc"}}),a.moduleClick("b_group_lm7kzczk_mc")},handleScanSuccess:function(e,t,n){switch(e){case"WX_CODE":this.handleWXCode(n);break;case"QR_CODE":this.handleQRCode(t);break;default:this.showToast()}},handleWXCode:function(e){var t=this;console.log("handleWXCode",e),e?this.navigateToPath(e).catch((function(){t.showToast()})):this.showToast()},handleQRCode:function(e){var t=this;if(e){var n=this.handlePathMapUrl(e);console.log("handleQRCode","result\n",e,"\npageUrl\n",n),this.navigateToPath(n).catch((function(){t.showToast()}))}else this.showToast()},handlePathMapUrl:function(t){var n=Object.entries(i).find((function(n){var a=e(n,1)[0];return t.includes(a)}));if(n){var a=e(n,2),o=(a[0],a[1]),c=o.includes("?")?"&":"?";return o="".concat(o).concat(c,"q=").concat(encodeURIComponent(t),"&from=mtwxmp")}return null},navigateToPath:function(e){return new Promise((function(t,a){n.navigateTo({url:e.startsWith("/")?e:"/".concat(e),success:t,fail:a})}))},checkNetworkStatus:function(){return new Promise((function(e,t){n.getNetworkType({success:function(n){"none"===n.networkType?t("网络异常，请检查网络设置"):e()},fail:function(){t("获取网络状态失败")}})}))},showToast:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"无法识别的二维码",t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:2e3;n.showToast({title:e,icon:"none",duration:t})}}});
},{isPage:false,isComponent:true,currentFile:'index/components/component-scan-code/index.js'});require("index/components/component-scan-code/index.js");