$gwx11_XC_2=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx11_XC_2 || [];
function gz$gwx11_XC_2_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx11_XC_2_1)return __WXML_GLOBAL__.ops_cached.$gwx11_XC_2_1
__WXML_GLOBAL__.ops_cached.$gwx11_XC_2_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'coming']])
})(__WXML_GLOBAL__.ops_cached.$gwx11_XC_2_1);return __WXML_GLOBAL__.ops_cached.$gwx11_XC_2_1
}
__WXML_GLOBAL__.ops_set.$gwx11_XC_2=z;
__WXML_GLOBAL__.ops_init.$gwx11_XC_2=true;
var x=['./pages/jointmember/components/_most-expected-movie.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx11_XC_2_1()
var fE=_v()
_(r,fE)
if(_oz(z,0,e,s,gg)){fE.wxVkey=1
}
fE.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx11_XC_2";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx11_XC_2();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/jointmember/components/_most-expected-movie.wxml'] = [$gwx11_XC_2, './pages/jointmember/components/_most-expected-movie.wxml'];else __wxAppCode__['pages/jointmember/components/_most-expected-movie.wxml'] = $gwx11_XC_2( './pages/jointmember/components/_most-expected-movie.wxml' );
	;__wxRoute = "pages/jointmember/components/_most-expected-movie";__wxRouteBegin = true;__wxAppCurrentFile__="pages/jointmember/components/_most-expected-movie.js";define("pages/jointmember/components/_most-expected-movie.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";function t(t){if(Array.isArray(t)){for(var i=0,e=Array(t.length);i<t.length;i++)e[i]=t[i];return e}return Array.from(t)}var i=Object.assign||function(t){for(var i=1;i<arguments.length;i++){var e=arguments[i];for(var o in e)Object.prototype.hasOwnProperty.call(e,o)&&(t[o]=e[o])}return t},e=require("../../../scripts/movie"),o=getApp();o.MovieComponent({properties:{},data:{limit:10,offset:0,coming:[],paging:{},hasMore:!1,lock:!1},attached:function(){this.fetchMovie()},methods:{fetchMovie:function(e){var n=this,r=o.$location.city?o.$location.city.id:0,a=this.data,c=a.limit,s=a.offset,h=a.coming;e&&(c=10,s=0),o.request().get("/mmdb/movie/v1/list/wish/order/coming.json").header({token:o.$user&&o.$user.token,"content-type":"application/json"}).query({ci:r,limit:c,offset:s}).host("api").end().then((function(r){var a=r.body.data;if(a){var c=a.coming,g=a.paging;if(c&&c.length){c.forEach((function(t){t.img=o.img(t.img,96,134),t.comingTitle=t.comingTitle.split(" ")[0]}));var f={paging:g,lock:!1,hasMore:g.hasMore};f=i({},f,e?{offset:c.length,coming:c}:{offset:s+c.length,coming:[].concat(t(h),t(c))}),n.setData(f)}}})).catch((function(t){n.reportError(t)}))},handleWish:function(t){var i=this,n=t.currentTarget.dataset,r=n.movie,a=n.index,c=r.id,s=r.wishst,h=r.wish,g=this.data.coming;o.checkLogin({warn:"添加想看前请先登录",ignoreLogin:!0,success:function(){i.triggerEvent("logined");var t=s?"delete":"post";i.stats("b_27362wna",{movie_id:c,type:"",index:a}),(0,e.movieWish)({method:t,movieId:c}).then((function(t){var e=(t.data||{}).id,o=s?"已取消想看":"已标记想看";e&&(g[a].wish=s?h-1:h+1,g[a].wishst=!s,i.setData({coming:g}),i.toast(o))})).catch((function(t){i.toast("系统繁忙, 请稍后重试～"),i.reportError(t)}))}})},handleClick:function(t){o.goto("/pages/movie/movie?movieId="+t.currentTarget.dataset.id)},movieScroll:function(t){var i=t.detail,e=i.scrollLeft,o=i.scrollWidth,n=this.data,r=n.hasMore,a=n.lock,c=n.coming;c&&c.length&&e/o>.5&&r&&!a&&(this.fetchMovie(),this.setData({lock:!0}))}}})}();
},{isPage:false,isComponent:true,currentFile:'pages/jointmember/components/_most-expected-movie.js'});require("pages/jointmember/components/_most-expected-movie.js");