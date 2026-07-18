$gwx_XC_3=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_3 || [];
function gz$gwx_XC_3_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_3_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_3_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_3_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'rootPortalSupported']])
Z([[9],[[9],[[9],[[8],'visible',[[7],[3,'visible']]],[[8],'title',[[7],[3,'title']]]],[[8],'mask',[[7],[3,'mask']]]],[[8],'maxRows',[[7],[3,'maxRows']]]])
Z([3,'layout'])
Z(z[1])
Z(z[2])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_3_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_3_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_3=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_3=true;
var x=['./components/toast/toast.wxml','./layout.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_3_1()
var o6=e_[x[0]].i
_ai(o6,x[1],e_,x[0],1,1)
var f7=_v()
_(r,f7)
if(_oz(z,0,e,s,gg)){f7.wxVkey=1
var c8=_v()
_(f7,c8)
var h9=_oz(z,2,e,s,gg)
var o0=_gd(x[0],h9,e_,d_)
if(o0){
var cAB=_1z(z,1,e,s,gg) || {}
var cur_globalf=gg.f
c8.wxXCkey=3
o0(cAB,cAB,c8,gg)
gg.f=cur_globalf
}
else _w(h9,x[0],2,60)
}
else{f7.wxVkey=2
var oBB=_v()
_(f7,oBB)
var lCB=_oz(z,4,e,s,gg)
var aDB=_gd(x[0],lCB,e_,d_)
if(aDB){
var tEB=_1z(z,3,e,s,gg) || {}
var cur_globalf=gg.f
oBB.wxXCkey=3
aDB(tEB,tEB,oBB,gg)
gg.f=cur_globalf
}
else _w(lCB,x[0],4,22)
}
f7.wxXCkey=1
o6.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_3";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_3();	if (__vd_version_info__.delayedGwx) __wxAppCode__['components/toast/toast.wxml'] = [$gwx_XC_3, './components/toast/toast.wxml'];else __wxAppCode__['components/toast/toast.wxml'] = $gwx_XC_3( './components/toast/toast.wxml' );
	;__wxRoute = "components/toast/toast";__wxRouteBegin = true;__wxAppCurrentFile__="components/toast/toast.js";define("components/toast/toast.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../@babel/runtime/helpers/objectSpread2"),e=require("../../@babel/runtime/helpers/slicedToArray"),i=require("../../utils/util.js"),s=require("../../constants/common/index.js");Component({data:{title:"",maxRows:"",mask:!1,visible:!1,rootPortalSupported:!1},lifetimes:{created:function(){this.initViewIndependentState()},attached:function(){this.setData({rootPortalSupported:(0,i.supportVersion)(s.VERSION_MAP.ROOT_PORTAL)}),this.setPageToastRef()},detached:function(){this.hideToast(),this.removePageToastRef()}},pageLifetimes:{show:function(){this.setPageToastRef()},hide:function(){this.removePageToastRef()}},methods:{noop:function(){},initViewIndependentState:function(){this.timerId=null},getCurrentPage:function(){var t=getCurrentPages();return t[t.length-1]||null},getDuration:function(t){var e=parseInt(t,10);return Number.isNaN(e)||e<0?1500:e},getMaxRows:function(t){var e=parseInt(t,10);return Number.isNaN(e)||e<1?"unset":e},getOptions:function(t){return Object.assign({title:"",mask:!1,maxRows:"unset",visible:!1},(0,i.isPrimitive)(t)?{}:t)},applyCallback:function(t){for(var e=arguments.length,i=new Array(e>1?e-1:0),s=1;s<e;s++)i[s-1]=arguments[s];return"function"==typeof t&&t.apply(void 0,i)},shouldPromisify:function(t){var e=(0,i.isPrimitive)(t)?{}:t;return![e.success,e.complete,e.fail].some((function(t){return"function"==typeof t}))},promisify:function(t){var s=(0,i.usePromise)(),a=e(s,3),r=a[0],o=a[1],n=a[2];return function(e){for(var s=Object.assign({},(0,i.isPrimitive)(e)?{}:e,{success:o,fail:n}),a=arguments.length,l=new Array(a>1?a-1:0),h=1;h<a;h++)l[h-1]=arguments[h];return t.call.apply(t,[this,s].concat(l)),r}},show:function(e){var i=this;this.timerId&&clearTimeout(this.timerId);var s=this.getOptions(e);try{var a=this.getDuration(s.duration),r={title:s.title||"",mask:Boolean(s.mask),maxRows:this.getMaxRows(s.maxRows),visible:!0};this.setData(r,(function(){var e={errMsg:"showToast:ok"};i.applyCallback(s.success,t({},e)),i.applyCallback(s.complete,t({},e))}),!0),this.timerId=setTimeout(this.hideToast.bind(this),a)}catch(e){var o={errMsg:"showToast:fail"};this.applyCallback(s.fail,t({},o)),this.applyCallback(s.complete,t({},o))}},hide:function(e){var s=this;this.timerId&&clearTimeout(this.timerId);var a=(0,i.isPrimitive)(e)?{}:e;try{this.setData(this.getOptions(),(function(){var e={errMsg:"hideToast:ok"};s.applyCallback(a.success,t({},e)),s.applyCallback(a.complete,t({},e))}),!0)}catch(e){var r={errMsg:"hideToast:fail"};this.applyCallback(a.fail,t({},r)),this.applyCallback(a.complete,t({},r))}},showToast:function(t){return(this.shouldPromisify(t)?this.promisify(this.show):this.show).call(this,t)},hideToast:function(t){return(this.shouldPromisify(t)?this.promisify(this.hide):this.hide).call(this,t)},setPageToastRef:function(){var t=this.getCurrentPage(),e=this.selectOwnerComponent();t&&t===e&&!t.$toastRef&&(t.$toastRef=this)},removePageToastRef:function(){var t=this.getCurrentPage();t&&t.$toastRef===this&&(this.data.visible&&wx.hideToast(),delete t.$toastRef)}}});
},{isPage:false,isComponent:true,currentFile:'components/toast/toast.js'});require("components/toast/toast.js");