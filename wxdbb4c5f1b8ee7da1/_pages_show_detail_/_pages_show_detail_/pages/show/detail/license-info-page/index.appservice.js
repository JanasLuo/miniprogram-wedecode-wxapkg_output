$gwx16_XC_66=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx16_XC_66 || [];
function gz$gwx16_XC_66_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx16_XC_66_1)return __WXML_GLOBAL__.ops_cached.$gwx16_XC_66_1
__WXML_GLOBAL__.ops_cached.$gwx16_XC_66_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx16_XC_66_1);return __WXML_GLOBAL__.ops_cached.$gwx16_XC_66_1
}
__WXML_GLOBAL__.ops_set.$gwx16_XC_66=z;
__WXML_GLOBAL__.ops_init.$gwx16_XC_66=true;
var x=['./pages/show/detail/license-info-page/index.wxml','/footer.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx16_XC_66_1()
var bSY=e_[x[0]].j
_ic(x[1],e_,x[0],e,s,r,gg);
bSY.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[x[1]]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx16_XC_66";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx16_XC_66();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/show/detail/license-info-page/index.wxml'] = [$gwx16_XC_66, './pages/show/detail/license-info-page/index.wxml'];else __wxAppCode__['pages/show/detail/license-info-page/index.wxml'] = $gwx16_XC_66( './pages/show/detail/license-info-page/index.wxml' );
	;__wxRoute = "pages/show/detail/license-info-page/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/show/detail/license-info-page/index.js";define("pages/show/detail/license-info-page/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var t=Object.assign||function(t){for(var e=1;e<arguments.length;e++){var n=arguments[e];for(var r in n)Object.prototype.hasOwnProperty.call(n,r)&&(t[r]=n[r])}return t},e=getApp();e.MoviePage({data:{cutomer:{}},onLoad:function(t){var e=t.id;this.getInfo(e)},getInfo:function(n){var r=this;return function(t){return function(){var e=t.apply(this,arguments);return new Promise((function(t,n){return function r(o,a){try{var u=e[o](a),c=u.value}catch(t){return void n(t)}if(!u.done)return Promise.resolve(c).then((function(t){r("next",t)}),(function(t){r("throw",t)}));t(c)}("next")}))}}(regeneratorRuntime.mark((function o(){return regeneratorRuntime.wrap((function(o){for(;;)switch(o.prev=o.next){case 0:try{e.request().get("/my/odea/publicity/detail?projectId="+n).host("myodea").query({token:e.$user.token,sellChannel:7}).header("content-type","application/json").allowErrObj().end().then((function(t){return t.body})).then((function(e){var n=e.success,o=e.data;n&&r.setData({cutomer:t({},o)})}))}catch(t){}case 1:case"end":return o.stop()}}),o,r)})))()}})}();
},{isPage:true,isComponent:true,currentFile:'pages/show/detail/license-info-page/index.js'});require("pages/show/detail/license-info-page/index.js");