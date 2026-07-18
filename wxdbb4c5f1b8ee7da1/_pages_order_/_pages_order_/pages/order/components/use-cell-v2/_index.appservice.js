$gwx8_XC_8=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx8_XC_8 || [];
function gz$gwx8_XC_8_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx8_XC_8_1)return __WXML_GLOBAL__.ops_cached.$gwx8_XC_8_1
__WXML_GLOBAL__.ops_cached.$gwx8_XC_8_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'hasBonus']])
Z([3,'_ontapMaoyanActivityAndCoupon'])
Z([3,'bonus-cell scroll-view-stats bonus-cell-v2'])
Z([3,'triggerCallback'])
Z([[7],[3,'countDownParams']])
})(__WXML_GLOBAL__.ops_cached.$gwx8_XC_8_1);return __WXML_GLOBAL__.ops_cached.$gwx8_XC_8_1
}
__WXML_GLOBAL__.ops_set.$gwx8_XC_8=z;
__WXML_GLOBAL__.ops_init.$gwx8_XC_8=true;
var x=['./pages/order/components/use-cell-v2/_index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx8_XC_8_1()
var o4G=_v()
_(r,o4G)
if(_oz(z,0,e,s,gg)){o4G.wxVkey=1
var c5G=_mz(z,'view',['catchtap',1,'class',1],[],e,s,gg)
var o6G=_mz(z,'count-down',['bind:callback',3,'params',1],[],e,s,gg)
_(c5G,o6G)
_(o4G,c5G)
}
o4G.wxXCkey=1
o4G.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx8_XC_8";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx8_XC_8();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/order/components/use-cell-v2/_index.wxml'] = [$gwx8_XC_8, './pages/order/components/use-cell-v2/_index.wxml'];else __wxAppCode__['pages/order/components/use-cell-v2/_index.wxml'] = $gwx8_XC_8( './pages/order/components/use-cell-v2/_index.wxml' );
	;__wxRoute = "pages/order/components/use-cell-v2/_index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/order/components/use-cell-v2/_index.js";define("pages/order/components/use-cell-v2/_index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var t=Object.assign||function(t){for(var e=1;e<arguments.length;e++){var n=arguments[e];for(var o in n)Object.prototype.hasOwnProperty.call(n,o)&&(t[o]=n[o])}return t},e=getApp();e.MovieComponent({properties:{movieId:String,callback:null,tapMaoyanActivityAndCoupon:null},data:{tips:"后失效",hasBonus:!1},lifetimes:{attached:function(){this._fetchBonus()}},methods:{_fetchBonus:function(){var n=this,o=this.properties.movieId;if(o){var a=e.$location;e.request().get("/market/chief/bonus/info.json").header({token:e.$user&&e.$user.token}).query({token:e.$user&&e.$user.token,channelId:e.channelId,movieId:o,ci:a.city?a.city.id:1}).host("api").ta().end().then((function(o){var a=o.body.data;if(o.body.success&&a){var i=a.hasBonus,s=a.bonusInfo;if(!i||!s)return;var r=s.bonusDesc,c=void 0===r?"":r,u=s.chiefAvatarUrl,v=void 0===u?"":u;c=c.replace(/\{(\S+)\}/g,(function(t,e){return'<span style="color: #F03D37">'+e+"</span>"})),v=e.img(v,48,48),n.stats("view","b_movie_lp723tvg_mv",{movie_id:n.data.movieId}),n.setData(t({hasBonus:i},s,{bonusDesc:c,chiefAvatarUrl:v,countDownParams:{endTime:s.bonusEndTime,key:"use-cell"}}))}else n.setData({hasBonus:!1})})).catch((function(t){n.setData({hasBonus:!1}),n.reportError(t)}))}},triggerCallback:function(){var t=this.data.bonusCouponList,e=void 0===t?[]:t;this.setData({tips:"已失效"}),this.triggerEvent("callback",e[0])},_ontapMaoyanActivityAndCoupon:function(){this.triggerEvent("tapMaoyanActivityAndCoupon"),this.stats("b_movie_lp723tvg_mc",{movie_id:this.data.movieId})}}})}();
},{isPage:false,isComponent:true,currentFile:'pages/order/components/use-cell-v2/_index.js'});require("pages/order/components/use-cell-v2/_index.js");