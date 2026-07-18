$gwx_XC_9=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_9 || [];
function gz$gwx_XC_9_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_9_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_9_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_9_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'showPage']])
Z([3,'weak-img'])
Z([3,'./weak-network.svg'])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_9_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_9_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_9=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_9=true;
var x=['./dynamic/dynamic.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_9_1()
var eFB=_v()
_(r,eFB)
if(_oz(z,0,e,s,gg)){eFB.wxVkey=1
var bGB=_mz(z,'image',['class',1,'src',1],[],e,s,gg)
_(eFB,bGB)
}
eFB.wxXCkey=1
eFB.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_9";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_9();	if (__vd_version_info__.delayedGwx) __wxAppCode__['dynamic/dynamic.wxml'] = [$gwx_XC_9, './dynamic/dynamic.wxml'];else __wxAppCode__['dynamic/dynamic.wxml'] = $gwx_XC_9( './dynamic/dynamic.wxml' );
	;__wxRoute = "dynamic/dynamic";__wxRouteBegin = true;__wxAppCurrentFile__="dynamic/dynamic.js";define("dynamic/dynamic.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../npm/@mtfe/mt-weapp-url/url.js"),t=require("../npm/@mtfe/mt-weapp-api/dist/index.js").wx,n=[];Component({options:{addGlobalClass:!0},properties:{case:{type:String}},data:{message:"分享链接或小程序码失效了，请尝试其它功能！",pageOffsetY:0},lifetimes:{attached:function(){var e=this;this.getPageOffsetY().then((function(t){t&&e.setData({pageOffsetY:t})}))},ready:function(){var r=this,i=getApp();i.getOpenId().then((function(a){var o=o||i.HornLite.fetch("fallbackpage_component",{openid:a}).catch((function(e){console.error(e),r.initGray=null}));return o.then((function(i){var a,o=getCurrentPages(),s=o.length,c=r.data.case;if("string"==typeof c&&(c=decodeURIComponent(c).replace(/:/g,"|").replace(/\|$/,""),!/^guide-popup-/.test(c)&&-1===n.indexOf(c))){if(s){if(a=o[s-1],void 0===r.selectOwnerComponent)return;if(r.selectOwnerComponent()!==a)return}if(i){var u=i[c];if(u){if(u.cmd){if("hide"===u.cmd)return;if("home"===u.cmd)return void t.switchTab({url:"/index/pages/mt/mt"});if("h5"===u.cmd||u.url&&0===u.url.indexOf("/index/pages/h5/h5")){var d=a?a.options:{};Array.isArray(u.queryFields)&&(d=u.queryFields.reduce((function(e,t){return void 0!==d[t]&&(e[t]=d[t]),e}),{}));var f="/dynamic-page/index?".concat((0,e.stringify)(d)),p="".concat(u.h5host||"https://portal-portm.meituan.com/cbt_mmp_web/gh_870576f3c6f9/prod/index.html","?path=").concat(encodeURIComponent(f)),m="".concat(u.webviewPath||"/index/pages/h5/h5","?weburl=").concat(encodeURIComponent(p));return void t.redirectTo({url:m})}return void t[u.cmd]({url:u.url})}u.message&&r.setData({message:u.message,showPage:!0})}}r.setData({showPage:!0})}})).catch((function(e){console.error(e),r.setData({showPage:!0})}))}))}},methods:{retry:function(){t.switchTab({url:"/index/pages/mt/mt"})},getPageOffsetY:function(){return new Promise((function(e,n){t.getSystemInfo({success:function(t){t&&t.windowHeight&&t.screenHeight?e(t.windowHeight-t.screenHeight):e(null)},fail:n})}))}}});
},{isPage:false,isComponent:true,currentFile:'dynamic/dynamic.js'});require("dynamic/dynamic.js");