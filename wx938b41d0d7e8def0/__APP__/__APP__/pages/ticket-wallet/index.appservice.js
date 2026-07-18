$gwx_XC_19=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_19 || [];
function gz$gwx_XC_19_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_19_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_19_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_19_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[8],'root',[[7],[3,'root']]])
Z([3,'taro_tmpl'])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_19_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_19_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_19=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_19=true;
var x=['./pages/ticket-wallet/index.wxml','../../base.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_19_1()
var fID=e_[x[0]].i
_ai(fID,x[1],e_,x[0],1,1)
var cJD=_v()
_(r,cJD)
var hKD=_oz(z,1,e,s,gg)
var oLD=_gd(x[0],hKD,e_,d_)
if(oLD){
var cMD=_1z(z,0,e,s,gg) || {}
var cur_globalf=gg.f
cJD.wxXCkey=3
oLD(cMD,cMD,cJD,gg)
gg.f=cur_globalf
}
else _w(hKD,x[0],2,14)
fID.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_19";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_19();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/ticket-wallet/index.wxml'] = [$gwx_XC_19, './pages/ticket-wallet/index.wxml'];else __wxAppCode__['pages/ticket-wallet/index.wxml'] = $gwx_XC_19( './pages/ticket-wallet/index.wxml' );
	;__wxRoute = "pages/ticket-wallet/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/ticket-wallet/index.js";define("pages/ticket-wallet/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../@babel/runtime/helpers/regeneratorRuntime"),n=require("../../@babel/runtime/helpers/slicedToArray");(wx.webpackJsonp=wx.webpackJsonp||[]).push([[7835],{1462:function(r,t,s){var i=s(6073),c=s(6499),u=s(6540),a=s(758),o=s.n(a),l=s(118),f=s(5618),p=s(2626),g=s.n(p),h=s(4848),x=!1,b=function(){var r=(0,u.useState)({url:void 0,loginSuccess:void 0}),t=n(r,2),s=t[0],i=t[1];(0,a.useDidShow)((0,c.A)(e().mark((function n(){var r,t,i;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,g().isLogin();case 2:if(r=e.sent,x||r){e.next=10;break}return x=!0,e.next=7,g().login();case 7:t=e.sent,i=t.success,r=i;case 10:if(!r){e.next=16;break}if(null==s||!s.url){e.next=13;break}return e.abrupt("return");case 13:p(),e.next=17;break;case 16:b();case 17:case"end":return e.stop()}}),n)}))));var p=function(){var n=(0,c.A)(e().mark((function n(){var r;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,g().getH5LoginUrl("https://m.damai.cn/shows/ticket/list.html?scene_source=wxmini_tab_webview");case 2:(r=e.sent)?i({url:r,loginSuccess:!0}):b(!0);case 4:case"end":return e.stop()}}),n)})));return function(){return n.apply(this,arguments)}}(),b=function(){var e=arguments.length>0&&void 0!==arguments[0]&&arguments[0];e&&o().showToast({title:"登录失败，请重试",icon:"none"}),i({url:"",loginSuccess:!1})};return(0,h.jsx)(l.Ss,{className:"bui-default-light",children:!1===s.loginSuccess?(0,h.jsx)(f.A,{theme:"show",message:"请登录",buttonText:"登录",onClick:function(){g().login().then((function(e){e.success?p():b(!0)})).catch((function(){return b(!0)}))},className:"error-tips"}):(null==s?void 0:s.url)&&(0,h.jsx)(l.SC,{src:null==s?void 0:s.url})})};Page((0,i.createPageConfig)(b,"pages/ticket-wallet/index",{root:{cn:[]}},{disableSwipeBack:!0}||{}))},2626:function(e){e.exports=require("../../lib/login/login")}},function(e){e.O(0,[6907,8096,2076],(function(){return n=1462,e(e.s=n);var n})),e.O()}]);
},{isPage:true,isComponent:true,currentFile:'pages/ticket-wallet/index.js'});require("pages/ticket-wallet/index.js");