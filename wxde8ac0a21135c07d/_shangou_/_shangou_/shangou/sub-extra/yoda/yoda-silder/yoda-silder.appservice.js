$gwx56_XC_159=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx56_XC_159 || [];
function gz$gwx56_XC_159_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx56_XC_159_1)return __WXML_GLOBAL__.ops_cached.$gwx56_XC_159_1
__WXML_GLOBAL__.ops_cached.$gwx56_XC_159_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'myverifyEvent'])
Z([3,'slider'])
Z([3,'yoda'])
Z([3,'yodaRef'])
})(__WXML_GLOBAL__.ops_cached.$gwx56_XC_159_1);return __WXML_GLOBAL__.ops_cached.$gwx56_XC_159_1
}
__WXML_GLOBAL__.ops_set.$gwx56_XC_159=z;
__WXML_GLOBAL__.ops_init.$gwx56_XC_159=true;
var x=['./shangou/sub-extra/yoda/yoda-silder/yoda-silder.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx56_XC_159_1()
var t7OB=_mz(z,'yodaSlider',['bind:yodaevent',0,'class',1,'id',1,'ref',2],[],e,s,gg)
_(r,t7OB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx56_XC_159";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx56_XC_159();	if (__vd_version_info__.delayedGwx) __wxAppCode__['shangou/sub-extra/yoda/yoda-silder/yoda-silder.wxml'] = [$gwx56_XC_159, './shangou/sub-extra/yoda/yoda-silder/yoda-silder.wxml'];else __wxAppCode__['shangou/sub-extra/yoda/yoda-silder/yoda-silder.wxml'] = $gwx56_XC_159( './shangou/sub-extra/yoda/yoda-silder/yoda-silder.wxml' );
	;__wxRoute = "shangou/sub-extra/yoda/yoda-silder/yoda-silder";__wxRouteBegin = true;__wxAppCurrentFile__="shangou/sub-extra/yoda/yoda-silder/yoda-silder.js";define("shangou/sub-extra/yoda/yoda-silder/yoda-silder.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../@babel/runtime/helpers/interopRequireDefault").default,t=require("../../../../@babel/runtime/helpers/regeneratorRuntime"),a=require("../../../../@babel/runtime/helpers/asyncToGenerator"),r=(e(require("../../../app.js")),e(require("../../../utils/business/errorInfoReport.js"))),n=require("../../../adapter/index.js"),o=require("../../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("shangou",{privacyMode:!0}),i=require("../../../../npm/@mtfe/archer/dist/es6/index.js").page,s=n.wxAPI.reLaunch,u=n.wxAPI.redirectTo;i({pageName:"验证中心",data:{},onTapPage:function(e){n.Jsguard.move(e)},onTouchMovePage:function(e){n.Jsguard.touch(e)},yodaRef:function(e){this.Yoda=e},showYoda:function(){var e=this;return a(t().mark((function a(){var r,i,s,u,d,c;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return r=(0,n.getStore)().getState(),i=r.dev.env,e.Yoda=e.selectComponent("#yoda"),s=o.getStorageSync("yodaOptionsData"),u=s.requestCode,d={qa:"test",st:"staging"}[i],t.next=6,n.Jsguard.getFinger();case 6:c=t.sent,e.Yoda.init({requestCode:u,env:d,appletsfp:c});case 8:case"end":return t.stop()}}),a)})))()},onReady:function(){this.Slider=this.selectComponent("#slider")},showSlider:function(){var e=getApp(),t=(0,n.getStore)().getState()||{},a=t.dev&&t.dev.env?t.dev.env:"";this.setYodaServer(a,e);var r=o.getStorageSync("yodaOptionsData").requestCode;this.Slider.showSlider({requestCode:r})},myverifyEvent:function(e){var t=e.detail||{},a=t.status,n=t.code,i=t.msg;if(1===a){var u=getApp();o.getStorageSync("yodaOptionsData").isPositive;u.yodaVerifyData=e.detail,this.successCallback()}else{if(33333===n){var d=getCurrentPages(),c=d.length-2,l="/".concat(d[c].route,"?").concat(function(e){for(var t=Object.keys(e),a=[],r=t.length-1;r>-1;--r){var n=t[r],o=e[n];""!==o&&null!=o&&a.push("".concat(n,"=").concat(o))}return a.join("&")}(d[c].options));["pages/index/index"].indexOf(d[c].route)>=0?s({url:l}):o.navigateBack({delta:1})}else o.showToast({title:99999===n?"滑块异常":"滑块验证异常",icon:"none",duration:2e3,complete:function(){}});r.default.raptorSetMetric("yoda-error",1,{status:a,code:n,msg:i})}},successCallback:function(){u({url:"/sub-extra/yoda/yoda-middle/yoda-middle"})},setYodaServer:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"pro",t=arguments.length>1?arguments[1]:void 0,a="https://verify.meituan.com";switch(e){case"qa":a="http://verify.inf.test.meituan.com";break;case"st":a="https://verify-test.meituan.com";break;default:a="https://verify.meituan.com"}t.globalData.yodaUrl=a}});
},{isPage:true,isComponent:true,currentFile:'shangou/sub-extra/yoda/yoda-silder/yoda-silder.js'});require("shangou/sub-extra/yoda/yoda-silder/yoda-silder.js");