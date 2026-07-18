$gwx4_XC_6=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx4_XC_6 || [];
function gz$gwx4_XC_6_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx4_XC_6_1)return __WXML_GLOBAL__.ops_cached.$gwx4_XC_6_1
__WXML_GLOBAL__.ops_cached.$gwx4_XC_6_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx4_XC_6_1);return __WXML_GLOBAL__.ops_cached.$gwx4_XC_6_1
}
__WXML_GLOBAL__.ops_set.$gwx4_XC_6=z;
__WXML_GLOBAL__.ops_init.$gwx4_XC_6=true;
var x=['./pages/search/wechat.wxml','/footer.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx4_XC_6_1()
var hCS=e_[x[0]].j
_ic(x[1],e_,x[0],e,s,r,gg);
hCS.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[x[1]]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx4_XC_6";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx4_XC_6();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/search/wechat.wxml'] = [$gwx4_XC_6, './pages/search/wechat.wxml'];else __wxAppCode__['pages/search/wechat.wxml'] = $gwx4_XC_6( './pages/search/wechat.wxml' );
	;__wxRoute = "pages/search/wechat";__wxRouteBegin = true;__wxAppCurrentFile__="pages/search/wechat.js";define("pages/search/wechat.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var e=getApp();e.MoviePage({val_cid:"c_movie_lubwhlhp",onLoad:function(a){var i=this;console.log(a);var t=a.widgetData?this.getWidgetParam("widgetData",a):null,o=this.getWidgetParam("wxParamData",a),n=t?t.data_type:"";if(t){var r=t[n+"_data"];return this.jump(n,r)}var c="北京",d="",m="";o.slot_list.forEach((function(e){var a=e.key,i=e.value;"city"===a&&(c=i),"movie_name"===a&&(d=i),"cinema_name"===a&&(m=i)})),this.loading(),e.request().get("/wxapp/search").query({city:c,movie_name:d,cinema_name:m}).end().then((function(e){var a=e.body.data_type,t=e.body[a+"_data"];i.jump(a,t)}))},isEncodeJson:function(e){return"string"==typeof e&&"%"===e.trim()[0]},getWidgetParam:function(e,a){return"query"===e?"wxSearchQuery"in a?decodeURIComponent(a.wxSearchQuery):a.query:a[e]&&("widgetData"===e||"wxParamData"===e||"data"===e)?this.isEncodeJson(a[e])?JSON.parse(decodeURIComponent(a[e])):JSON.parse(a[e]):void 0},jump:function(e,a){var i=a.movie_id,t=void 0===i?"":i,o=a.cinema_id,n=void 0===o?"":o,r=a.movie_city,c=void 0===r?"":r,d=a.movie_city_id,m=void 0===d?"":d;"movie"===e&&t?wx.redirectTo({url:"/pages/movie/movie?movieId="+t+"&cityId="+m+"&cityName="+c+"&utm_source=wechat_search"}):"cinema"===e&&n&&wx.redirectTo({url:"/pages/cinemasub/cinema?cinemaId="+n+"&movieId="+t+"&utm_source=wechat_search"})}})}();
},{isPage:true,isComponent:true,currentFile:'pages/search/wechat.js'});require("pages/search/wechat.js");