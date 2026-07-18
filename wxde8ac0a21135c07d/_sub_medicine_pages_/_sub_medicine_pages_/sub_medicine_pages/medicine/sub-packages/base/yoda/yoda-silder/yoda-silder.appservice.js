$gwx63_XC_187=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx63_XC_187 || [];
function gz$gwx63_XC_187_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx63_XC_187_1)return __WXML_GLOBAL__.ops_cached.$gwx63_XC_187_1
__WXML_GLOBAL__.ops_cached.$gwx63_XC_187_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'myverifyEvent'])
Z([3,'slider'])
Z([3,'yoda'])
Z([3,'yodaRef'])
})(__WXML_GLOBAL__.ops_cached.$gwx63_XC_187_1);return __WXML_GLOBAL__.ops_cached.$gwx63_XC_187_1
}
__WXML_GLOBAL__.ops_set.$gwx63_XC_187=z;
__WXML_GLOBAL__.ops_init.$gwx63_XC_187=true;
var x=['./sub_medicine_pages/medicine/sub-packages/base/yoda/yoda-silder/yoda-silder.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx63_XC_187_1()
var x95B=_mz(z,'yodaSlider',['bind:yodaevent',0,'class',1,'id',1,'ref',2],[],e,s,gg)
_(r,x95B)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx63_XC_187";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx63_XC_187();	if (__vd_version_info__.delayedGwx) __wxAppCode__['sub_medicine_pages/medicine/sub-packages/base/yoda/yoda-silder/yoda-silder.wxml'] = [$gwx63_XC_187, './sub_medicine_pages/medicine/sub-packages/base/yoda/yoda-silder/yoda-silder.wxml'];else __wxAppCode__['sub_medicine_pages/medicine/sub-packages/base/yoda/yoda-silder/yoda-silder.wxml'] = $gwx63_XC_187( './sub_medicine_pages/medicine/sub-packages/base/yoda/yoda-silder/yoda-silder.wxml' );
	;__wxRoute = "sub_medicine_pages/medicine/sub-packages/base/yoda/yoda-silder/yoda-silder";__wxRouteBegin = true;__wxAppCurrentFile__="sub_medicine_pages/medicine/sub-packages/base/yoda/yoda-silder/yoda-silder.js";define("sub_medicine_pages/medicine/sub-packages/base/yoda/yoda-silder/yoda-silder.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../../../@babel/runtime/helpers/interopRequireDefault").default,t=require("../../../../../../@babel/runtime/helpers/regeneratorRuntime"),a=require("../../../../../../@babel/runtime/helpers/asyncToGenerator");require("../../../../app.js");var r=e(require("../../../../base/context/index.js")),n=e(require("../../../../base/owl/index.js")),i=e(require("../../../../base/jsguard/index.js")),o=e(require("../../../../base/router/index.js")),s=require("../../../../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("medicine",{privacyMode:!0}),u=require("../../../../../../npm/@mtfe/archer/dist/es6/index.js").page;u({pageName:"验证中心",data:{},onTapPage:function(e){i.default.move(e)},onTouchMovePage:function(e){i.default.touch(e)},yodaRef:function(e){this.Yoda=e},showYoda:function(){var e=this;return a(t().mark((function a(){var n,o,u,d,c;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return n=r.default.wxApiEnv,e.Yoda=e.selectComponent("#yoda"),o=s.getStorageSync("yodaOptionsData"),u=o.requestCode,d={test:"test",staging:"staging"}[n],t.next=6,i.default.getFinger();case 6:c=t.sent,e.Yoda.init({requestCode:u,env:d,appletsfp:c});case 8:case"end":return t.stop()}}),a)})))()},onReady:function(){this.Slider=this.selectComponent("#slider")},showSlider:function(){var e=getApp(),t=r.default.wxApiEnv;this.setYodaServer(t,e);var a=s.getStorageSync("yodaOptionsData").requestCode;this.Slider.showSlider({requestCode:a})},myverifyEvent:function(e){var t=e.detail||{},a=t.status,r=t.code,i=t.msg;if(1===a){var o=getApp();s.getStorageSync("yodaOptionsData").isPositive;o.yodaVerifyData=e.detail,this.successCallback()}else{if(33333===r){var u=getCurrentPages(),d=u.length-2,c="/".concat(u[d].route,"?").concat(function(e){for(var t=Object.keys(e),a=[],r=t.length-1;r>-1;--r){var n=t[r],i=e[n];""!==i&&null!=i&&a.push("".concat(n,"=").concat(i))}return a.join("&")}(u[d].options));["pages/index/index"].indexOf(u[d].route)>=0?s.reLaunch({url:c}):s.navigateBack({delta:1})}else s.showToast({title:99999===r?"滑块异常":"滑块验证异常",icon:"none",duration:2e3,complete:function(){}});n.default.reportWarn({type:"yoda-error",content:JSON.stringify({status:a,code:r,msg:i})})}},successCallback:function(){o.default.redirectTo({url:"/sub-packages/base/yoda/yoda-middle/yoda-middle"})},setYodaServer:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"pro",t=arguments.length>1?arguments[1]:void 0,a="https://verify.meituan.com";switch(e){case"test":a="http://verify.inf.test.meituan.com";break;case"staging":a="https://verify-test.meituan.com";break;default:a="https://verify.meituan.com"}t.globalData.yodaUrl=a}});
},{isPage:true,isComponent:true,currentFile:'sub_medicine_pages/medicine/sub-packages/base/yoda/yoda-silder/yoda-silder.js'});require("sub_medicine_pages/medicine/sub-packages/base/yoda/yoda-silder/yoda-silder.js");