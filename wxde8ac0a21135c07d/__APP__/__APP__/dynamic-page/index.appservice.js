$gwx_XC_8=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_8 || [];
function gz$gwx_XC_8_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_8_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_8_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_8_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'case']])
Z([3,'d'])
Z([1,true])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_8_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_8_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_8=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_8=true;
var x=['./dynamic-page/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_8_1()
var aDB=_mz(z,'dynamic',['case',0,'id',1,'useWeakNetwork',1],[],e,s,gg)
_(r,aDB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_8";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_8();	if (__vd_version_info__.delayedGwx) __wxAppCode__['dynamic-page/index.wxml'] = [$gwx_XC_8, './dynamic-page/index.wxml'];else __wxAppCode__['dynamic-page/index.wxml'] = $gwx_XC_8( './dynamic-page/index.wxml' );
	;__wxRoute = "dynamic-page/index";__wxRouteBegin = true;__wxAppCurrentFile__="dynamic-page/index.js";define("dynamic-page/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../@babel/runtime/helpers/interopRequireDefault").default,n=require("../@babel/runtime/helpers/objectWithoutProperties"),t=require("../@babel/runtime/helpers/slicedToArray"),c=e(require("../dynamic/config.js")),o=["scene"],a=require("../npm/@mtfe/mt-weapp-api/dist/index.js").wx,r=require("../npm/@mtfe/archer/dist/es6/index.js").page,i=require("../utils/util.js"),s=["page-pay-result","page-marketing-code","page-near-recommend","page-pay-entrance","page-webview-h5"],p=["expenses-guide"];r({onLoad:function(e){this.options=e;var c=e.scene,r=n(e,o),u=function(e){try{var n=e.split(/:|\|/),c=t(n,2),o=c[0],a=c[1];return"pay-complete-marketing"===a&&-1!==s.indexOf(o)?"".concat("/acquire/caster","/").concat(o,"/index"):"genechain"===a&&-1!==p.indexOf(o)&&"/expenses/pages/index/index"}catch(e){return!1}}(c);u?a.redirectTo({url:i.formatUrl(u,r)}):"debug"===e.scene?this.setData({case:"debug-panel"}):0===e.scene.indexOf("mt-scene")?(e.sceneName=e.scene.replace("mt-scene-",""),this.setData({case:"mt-scene-redirect"})):this.setData({case:decodeURIComponent(e.scene)})},onShareAppMessage:function(){},onReachBottom:function(){},onPullDownRefresh:function(){this.selectComponent("#d").$reload().catch((function(e){console.error(e)})).then((function(){a.stopPullDownRefresh()}))},onHide:function(){var e=this.options.scene,n=this.selectComponent("#d");if(n){var t=n.perf;t&&a.getNetworkType({success:function(n){var o=n.networkType;a.getSystemInfo({success:function(n){var r=n.system,i=n.version,s=n.SDKVersion,p=n.platform;a.request({header:{"content-type":"application/x-www-form-urlencoded;"},url:"https://catfront.dianping.com/api/speed?v=1&customspeed=".concat(t.ready,"&os=").concat(r,"&wxVersion=").concat(i,"&wxLibVersion=").concat(s,"&container=").concat(p,"&network=").concat(o,"&pageurl=","dynamic-".concat(c.default.project,"-").concat(e,"-").concat(c.default.env),"&project=mt-weapp&timestamp=").concat(Date.now(),"&speed=0|0|0")})}})}})}},onShow:function(){},onReady:function(){},onUnload:function(){},onPageScroll:function(){}});
},{isPage:true,isComponent:true,currentFile:'dynamic-page/index.js'});require("dynamic-page/index.js");