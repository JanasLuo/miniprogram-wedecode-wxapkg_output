$gwx63_XC_186=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx63_XC_186 || [];
function gz$gwx63_XC_186_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx63_XC_186_1)return __WXML_GLOBAL__.ops_cached.$gwx63_XC_186_1
__WXML_GLOBAL__.ops_cached.$gwx63_XC_186_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx63_XC_186_1);return __WXML_GLOBAL__.ops_cached.$gwx63_XC_186_1
}
__WXML_GLOBAL__.ops_set.$gwx63_XC_186=z;
__WXML_GLOBAL__.ops_init.$gwx63_XC_186=true;
var x=['./sub_medicine_pages/medicine/sub-packages/base/yoda/yoda-middle/yoda-middle.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx63_XC_186_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx63_XC_186";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx63_XC_186();	if (__vd_version_info__.delayedGwx) __wxAppCode__['sub_medicine_pages/medicine/sub-packages/base/yoda/yoda-middle/yoda-middle.wxml'] = [$gwx63_XC_186, './sub_medicine_pages/medicine/sub-packages/base/yoda/yoda-middle/yoda-middle.wxml'];else __wxAppCode__['sub_medicine_pages/medicine/sub-packages/base/yoda/yoda-middle/yoda-middle.wxml'] = $gwx63_XC_186( './sub_medicine_pages/medicine/sub-packages/base/yoda/yoda-middle/yoda-middle.wxml' );
	;__wxRoute = "sub_medicine_pages/medicine/sub-packages/base/yoda/yoda-middle/yoda-middle";__wxRouteBegin = true;__wxAppCurrentFile__="sub_medicine_pages/medicine/sub-packages/base/yoda/yoda-middle/yoda-middle.js";define("sub_medicine_pages/medicine/sub-packages/base/yoda/yoda-middle/yoda-middle.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../../../@babel/runtime/helpers/interopRequireDefault").default;require("../../../../app.js");var r=e(require("../../../../base/wmp/init-page/index.js")),t=require("../../../../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("medicine",{privacyMode:!0}),a={pageName:"yoda验证",data:{},redirect:!1,requestCode:0,onLoad:function(e){var r=t.getStorageSync("yodaOptionsData")||{},a=r.redirect,i=r.redirect_url,d=r.delta,s=r.requestCode,o=r.isPositive,n=void 0!==o&&o;this.redirect=a||!1,this.requestCode=s;var u=i;if(a){var p=u.split("?")[0];if(["/pages/index/index"].indexOf(p)>=0)return;if(["/pages/orders/orders","/pages/mine/mine"].indexOf(p)>=0)return;n?t.navigateBack({delta:1}):t.redirectTo({url:u})}else{var c=Object.create(null);c.requestCode=e.requestCode,c.responseCode=e.responseCode,c.status=e.status,getApp().yodaVerifyData=c,t.removeStorage({key:"yodaOptionsData",complete:function(){t.navigateBack({delta:d})}})}}};(0,r.default)(a);
},{isPage:true,isComponent:true,currentFile:'sub_medicine_pages/medicine/sub-packages/base/yoda/yoda-middle/yoda-middle.js'});require("sub_medicine_pages/medicine/sub-packages/base/yoda/yoda-middle/yoda-middle.js");