$gwx15_XC_8=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx15_XC_8 || [];
function gz$gwx15_XC_8_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx15_XC_8_1)return __WXML_GLOBAL__.ops_cached.$gwx15_XC_8_1
__WXML_GLOBAL__.ops_cached.$gwx15_XC_8_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'title']])
})(__WXML_GLOBAL__.ops_cached.$gwx15_XC_8_1);return __WXML_GLOBAL__.ops_cached.$gwx15_XC_8_1
}
__WXML_GLOBAL__.ops_set.$gwx15_XC_8=z;
__WXML_GLOBAL__.ops_init.$gwx15_XC_8=true;
var x=['./movie/pages/goods/order-result.wxml','/movie/tpls/footer.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx15_XC_8_1()
var aFN=e_[x[0]].j
var tGN=_v()
_(r,tGN)
if(_oz(z,0,e,s,gg)){tGN.wxVkey=1
}
_ic(x[1],e_,x[0],e,s,r,gg);
tGN.wxXCkey=1
aFN.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[x[1]]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx15_XC_8";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx15_XC_8();	if (__vd_version_info__.delayedGwx) __wxAppCode__['movie/pages/goods/order-result.wxml'] = [$gwx15_XC_8, './movie/pages/goods/order-result.wxml'];else __wxAppCode__['movie/pages/goods/order-result.wxml'] = $gwx15_XC_8( './movie/pages/goods/order-result.wxml' );
	;__wxRoute = "movie/pages/goods/order-result";__wxRouteBegin = true;__wxAppCurrentFile__="movie/pages/goods/order-result.js";define("movie/pages/goods/order-result.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("movie",{privacyMode:!0}),t=Object.assign||function(e){for(var t=1;t<arguments.length;t++){var s=arguments[t];for(var r in s)Object.prototype.hasOwnProperty.call(s,r)&&(e[r]=s[r])}return e};require("../../scripts/movie.js"),require("../../scripts/user.js");var s=require("../../scripts/global.js"),r=require("../../scripts/page.js"),n={0:{iconType:"waiting",btnText:"刷新结果",btnHandler:"fetchResult"},1:{iconType:"success",btnText:"刷新结果",btnHandler:"fetchResult"},2:{iconType:"info",btnText:"重新购买",btnHandler:"back"},3:{iconType:"success",btnText:"刷新结果",btnHandler:"fetchResult"}};r({onLoad:function(e){this.options=e,this.fetchResult()},onPullDownRefresh:function(){this.fetchResult().then(e.stopPullDownRefresh,e.stopPullDownRefresh)},fetchResult:function(){var r=this;return s.request().config("barLoading",!0).get("/hostproxy/goods/trade/order/"+this.options.disOrderId+"/pay/result.json").header({token:s.$user.token,"x-host":"http://maoyanapi.vip.sankuai.com"}).end().then((function(s){if(s.body&&s.body.success){var o=s.body.data;return r.setData(t({},o,n[o.status])),3===o.status&&setTimeout((function(){e.redirectTo({url:"./order-detail?disOrderId="+r.options.disOrderId})}),800),o}}))},back:function(){e.navigateBack()}});
},{isPage:true,isComponent:true,currentFile:'movie/pages/goods/order-result.js'});require("movie/pages/goods/order-result.js");