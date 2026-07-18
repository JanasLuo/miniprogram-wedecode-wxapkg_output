$gwx0_XC_20=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx0_XC_20 || [];
function gz$gwx0_XC_20_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx0_XC_20_1)return __WXML_GLOBAL__.ops_cached.$gwx0_XC_20_1
__WXML_GLOBAL__.ops_cached.$gwx0_XC_20_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[8],'root',[[7],[3,'root']]])
Z([3,'taro_tmpl'])
})(__WXML_GLOBAL__.ops_cached.$gwx0_XC_20_1);return __WXML_GLOBAL__.ops_cached.$gwx0_XC_20_1
}
__WXML_GLOBAL__.ops_set.$gwx0_XC_20=z;
__WXML_GLOBAL__.ops_init.$gwx0_XC_20=true;
var x=['./subPackages/notification/index.wxml','../../base.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx0_XC_20_1()
var o8D=e_[x[0]].i
_ai(o8D,x[1],e_,x[0],1,1)
var x9D=_v()
_(r,x9D)
var o0D=_oz(z,1,e,s,gg)
var fAE=_gd(x[0],o0D,e_,d_)
if(fAE){
var cBE=_1z(z,0,e,s,gg) || {}
var cur_globalf=gg.f
x9D.wxXCkey=3
fAE(cBE,cBE,x9D,gg)
gg.f=cur_globalf
}
else _w(o0D,x[0],2,14)
o8D.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx0_XC_20";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx0_XC_20();	if (__vd_version_info__.delayedGwx) __wxAppCode__['subPackages/notification/index.wxml'] = [$gwx0_XC_20, './subPackages/notification/index.wxml'];else __wxAppCode__['subPackages/notification/index.wxml'] = $gwx0_XC_20( './subPackages/notification/index.wxml' );
	;__wxRoute = "subPackages/notification/index";__wxRouteBegin = true;__wxAppCurrentFile__="subPackages/notification/index.js";define("subPackages/notification/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../@babel/runtime/helpers/regeneratorRuntime"),t=require("../../@babel/runtime/helpers/slicedToArray");(wx.webpackJsonp=wx.webpackJsonp||[]).push([[7267],{8551:function(n,i,o){var r=o(6073),a=o(6499),s=o(4595),c=o(118),u=o(758),l=o.n(u),p=o(6540),f=o(2626),d=o.n(f),v=o(4573),g=o(4848),m=function(){var n=(0,p.useState)({imageUrl:"",positiveTitle:"开启提醒",negativeTitle:"暂不开启提醒",args:[],mtopApiName:"",mtopApiConfig:"",mtopApiArgs:"",positiveBtnTextColor:"",negativeBtnTextColor:""}),i=t(n,2),o=i[0],r=i[1],f=(0,u.useRouter)();(0,u.useLoad)((function(){var e=(null==f?void 0:f.params)||{},t=e.args,n=void 0===t?"":t,i=e.bgUrl,a=void 0===i?"":i,c=e.mtopApiName,u=void 0===c?"":c,l=e.mtopApiConfig,p=void 0===l?"":l,d=e.mtopApiArgs,v=void 0===d?"":d,g=e.positiveBtnTextColor,m=void 0===g?"":g,x=e.negativeBtnTextColor,h=void 0===x?"":x,b=[];try{b=JSON.parse(decodeURIComponent(n)).map((function(e){return"string"!=typeof e.entityIds&&e.entityIds.length>0&&(e.entityIds=e.entityIds[0]),e})),r((0,s.A)((0,s.A)({},o),{},{imageUrl:decodeURIComponent(a),mtopApiName:u,mtopApiConfig:p?JSON.parse(decodeURIComponent(p)):{},mtopApiArgs:v?JSON.parse(decodeURIComponent(v)):{},positiveBtnTextColor:m,negativeBtnTextColor:h,args:b}))}catch(e){}}));var m=function(e){l().showLoading({title:"消息订阅中~"}),x({templateIds:e.join(",")}).then((function(){l().hideLoading(),l().showToast({title:"订阅成功~",icon:"none"}),setTimeout((function(){l().navigateBack()}),1500)})).catch((function(e){var t=e.message,n=void 0===t?"订阅失败，请稍后再试":t;l().hideLoading(),l().showToast({title:n,icon:"none"})}))},x=function(){var n=(0,a.A)(e().mark((function n(i){var o,r,a,c;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,v.A.subscribeMessage({data:(0,s.A)({platform:42},i)});case 2:if(o=e.sent,r=t(o,2),a=r[0],c=r[1],!a){e.next=8;break}throw new Error(a);case 8:return e.abrupt("return",c);case 9:case"end":return e.stop()}}),n)})));return function(e){return n.apply(this,arguments)}}();return(0,g.jsx)(c.Ss,{className:"notification-container",children:(0,g.jsxs)(c.Ss,{className:"notification-view-content",children:[(0,g.jsx)(c._V,{src:o.imageUrl||"",mode:"aspectFill",className:"img-content"}),(0,g.jsxs)(c.Ss,{className:"btn-container",children:[(0,g.jsx)(c.Ss,{className:"positive-btn",onTap:function(){var t=o.args,n=void 0===t?[]:t;if(0!==n.length){var i=n.map((function(e){return e.entityIds}));l().requestSubscribeMessage({tmplIds:i,success:function(){var t=(0,a.A)(e().mark((function t(n){var o,r;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(!((o=(i||[]).filter((function(e){return"accept"===n[e]})))&&o.length>0)){e.next=16;break}return e.next=4,d().isLogin();case 4:if(!e.sent){e.next=9;break}m(o),e.next=16;break;case 9:return e.next=11,d().login();case 11:if(r=e.sent,r.success){e.next=15;break}return e.abrupt("return",void l().showToast({title:"登录失败，请登录后重试",icon:"none"}));case 15:m(o);case 16:case"end":return e.stop()}}),t)})));return function(e){return t.apply(this,arguments)}}(),entityIds:[]})}else l().showToast({title:"暂时无法订阅，请退出后再试~",icon:"none"})},style:{color:(null==o?void 0:o.positiveBtnTextColor)||"#80461D"},children:null==o?void 0:o.positiveTitle}),(0,g.jsx)(c.Ss,{className:"negative-btn",onTap:function(){l().navigateBack()},style:{color:(null==o?void 0:o.negativeBtnTextColor)||"#fff"},children:null==o?void 0:o.negativeTitle})]})]})})};Page((0,r.createPageConfig)(m,"subPackages/notification/index",{root:{cn:[]}},{enablePullDownRefresh:!1,navigationBarTitleText:"活动提醒",navigationBarTextStyle:"black",backgroundTextStyle:"light",navigationBarBackgroundColor:"#ffffff"}||{}))},9001:function(e){e.exports=require("../../common/config")},8273:function(e){e.exports=require("../../global_data")},2557:function(e){e.exports=require("../../lib/fetch/Client")},8022:function(e){e.exports=require("../../lib/fetch/index")},2626:function(e){e.exports=require("../../lib/login/login")},797:function(e){e.exports=require("../../utils/util")},2208:function(e){e.exports=require("../../alita_node/@ali/aplus_universal/aplus_universal.js")}},function(e){e.O(0,[6907,8096,2076],(function(){return t=8551,e(e.s=t);var t})),e.O()}]);
},{isPage:true,isComponent:true,currentFile:'subPackages/notification/index.js'});require("subPackages/notification/index.js");