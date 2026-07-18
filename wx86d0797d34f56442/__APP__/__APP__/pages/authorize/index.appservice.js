$gwx_XC_32=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_32 || [];
function gz$gwx_XC_32_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_32_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_32_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_32_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_32_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_32_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_32=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_32=true;
var x=['./pages/authorize/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_32_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_32";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_32();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/authorize/index.wxml'] = [$gwx_XC_32, './pages/authorize/index.wxml'];else __wxAppCode__['pages/authorize/index.wxml'] = $gwx_XC_32( './pages/authorize/index.wxml' );
	;__wxRoute = "pages/authorize/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/authorize/index.js";define("pages/authorize/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e,t=require("../../@babel/runtime/helpers/interopRequireDefault").default,r=require("../../@babel/runtime/helpers/regeneratorRuntime"),n=require("../../@babel/runtime/helpers/asyncToGenerator"),a=t(require("../login/util")),i=t(require("../../public/loginUtil")),o=require("../../util/util"),u=require("../../util/sgm-log"),c=require("../../api/index.js").requestApi;wx.getSystemInfoSync();Page({data:{loading:!0,checkboxValue:!1},onLoad:(e=n(r().mark((function e(t){return r().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if((0,u.sgmLog)(1,"小程序-授权页",{error:"1"}),this.setData({url:decodeURIComponent(t.url)}),(0,o.checkIsLogin)()){e.next=5;break}return i.default.toLogin(),e.abrupt("return");case 5:case"end":return e.stop()}}),e,this)}))),function(t){return e.apply(this,arguments)}),goAgreementDetail:function(e){var t=e.currentTarget.dataset.id;a.default.navigateToH5({page:"https://hlc.m.jd.com/article/?id=".concat(t)})},onAuthorize:function(){var e=this;return n(r().mark((function t(){var n,a,i,o;return r().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(n=e.data,a=n.url,!n.checkboxValue){t.next=8;break}return t.next=4,c("authorize",{},"POST");case 4:"0000"===(i=t.sent).code?(o="您已授权，无需重复授权",i.data&&(o="授权成功"),wx.showToast({icon:"none",duration:1e3,title:o}),setTimeout((function(){wx.redirectTo({url:a})}),1e3)):wx.showToast({icon:"none",duration:2e3,title:i.msg}),t.next=9;break;case 8:wx.showToast({icon:"none",duration:2e3,title:"请勾选同意协议"});case 9:case"end":return t.stop()}}),t)})))()},radioChange:function(e){this.setData({checkboxValue:!this.data.checkboxValue})}});
},{isPage:true,isComponent:true,currentFile:'pages/authorize/index.js'});require("pages/authorize/index.js");