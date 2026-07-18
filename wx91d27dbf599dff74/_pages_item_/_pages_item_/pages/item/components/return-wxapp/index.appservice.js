$gwx25_XC_15=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx25_XC_15 || [];
function gz$gwx25_XC_15_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx25_XC_15_1)return __WXML_GLOBAL__.ops_cached.$gwx25_XC_15_1
__WXML_GLOBAL__.ops_cached.$gwx25_XC_15_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx25_XC_15_1);return __WXML_GLOBAL__.ops_cached.$gwx25_XC_15_1
}
__WXML_GLOBAL__.ops_set.$gwx25_XC_15=z;
__WXML_GLOBAL__.ops_init.$gwx25_XC_15=true;
var x=['./pages/item/components/return-wxapp/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx25_XC_15_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx25_XC_15";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx25_XC_15();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/item/components/return-wxapp/index.wxml'] = [$gwx25_XC_15, './pages/item/components/return-wxapp/index.wxml'];else __wxAppCode__['pages/item/components/return-wxapp/index.wxml'] = $gwx25_XC_15( './pages/item/components/return-wxapp/index.wxml' );
	;__wxRoute = "pages/item/components/return-wxapp/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/item/components/return-wxapp/index.js";define("pages/item/components/return-wxapp/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function t(t){return t&&t.__esModule?t:{default:t}}var e=require("../../../../bases/component.js"),n=t(require("../../../../common/wxcontext")),i=require("../../../../common/biz"),a=t(require("../../../../api/Ptag/report_manager_wqvue")),r=getApp(),o={EXP_RETURN_BTN:"138957.1.1",CLICK_RETURN_BTN:"138957.1.2",EXP_RETURN_SUCCESS:"138957.1.3",EXP_RETURN_FAIL:"138957.1.4"};new e.JDComponent({data:{hidden:!0,tip:""},properties:{appidTipObj:{type:Object},bottom:{type:String,value:"220rpx"},source:{type:String,value:"unknow"},showInJdXcx:{type:Boolean,value:!0},showInJxXcx:{type:Boolean,value:!1}},attached:function(){this.init()},pageLifetimes:{hide:function(){this.setData({hidden:!0})},show:function(){this.init()}},methods:{init:function(){var t=this,e=r.scene,i=r.referrerInfo,u=(void 0===i?{}:i).appId,c=this.data,p=c.showInJdXcx,s=c.showInJxXcx,d=c.source,f="2"==n.default.JD.cookie.get("wxapp_type");return!(1037!=e||!n.default.navigateBackMiniProgram)&&(!(f&&!s||!f&&!p)&&void this.getPPMSConfig().then(function(e){e[u]&&(t.setData({tip:e[u],hidden:!1}),t.triggerEvent("returnWxappBtnShow"),a.default.addPtagExposure(o.EXP_RETURN_BTN,{source:d}))}))},returnWxapp:function(t){var e=this,i=this.data.source;n.default.navigateBackMiniProgram({extraData:{},success:function(t){e.triggerEvent("returnWxappSuccess",t),a.default.addPtagExposure(o.EXP_RETURN_SUCCESS,{source:i})},fail:function(t){e.triggerEvent("returnWxappFail",t),a.default.addPtagExposure(o.EXP_RETURN_FAIL,{source:i})},complete:function(){e.setData({hidden:!0})}}),this.triggerEvent("returnWxappBtnClick",t),a.default.addPtag(o.CLICK_RETURN_BTN,{source:i})},getPPMSConfig:function(){var t=this.data.appidTipObj;return new Promise(function(e,n){return t?e(t):(0,i.getPPMS)(37188,{expire:"3m"}).then(function(){var t={};(arguments.length>0&&void 0!==arguments[0]?arguments[0]:[]).forEach(function(e){t[e.appId]=e.text}),e(t)}).catch(function(t){e({})})})}}});
},{isPage:false,isComponent:true,currentFile:'pages/item/components/return-wxapp/index.js'});require("pages/item/components/return-wxapp/index.js");