$gwx15_XC_11=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx15_XC_11 || [];
function gz$gwx15_XC_11_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx15_XC_11_1)return __WXML_GLOBAL__.ops_cached.$gwx15_XC_11_1
__WXML_GLOBAL__.ops_cached.$gwx15_XC_11_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'1378'])
Z([[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[8],'mMovies',[[7],[3,'mMovies']]],[[8],'mCinemas',[[7],[3,'mCinemas']]]],[[8],'mPaging',[[7],[3,'mPaging']]]],[[8],'mRequesting',[[7],[3,'mRequesting']]]],[[8],'mDisabledCityPage',[[7],[3,'mDisabledCityPage']]]],[[8],'showBgModal',[[7],[3,'showBgModal']]]],[[8],'selectBarItems',[[7],[3,'selectBarItems']]]],[[8],'selectItems',[[7],[3,'selectItems']]]],[[8],'selectedItems',[[7],[3,'selectedItems']]]],[[8],'activeAreaFilter',[[7],[3,'activeAreaFilter']]]])
Z([3,'movie-cinema'])
})(__WXML_GLOBAL__.ops_cached.$gwx15_XC_11_1);return __WXML_GLOBAL__.ops_cached.$gwx15_XC_11_1
}
__WXML_GLOBAL__.ops_set.$gwx15_XC_11=z;
__WXML_GLOBAL__.ops_init.$gwx15_XC_11=true;
var x=['./movie/pages/home/index.wxml','./_movie-cinema.wxml','/movie/tpls/footer.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx15_XC_11_1()
var c2N=e_[x[0]].i
var h3N=e_[x[0]].j
_ai(c2N,x[1],e_,x[0],1,1)
var o4N=_n('bannerAd')
_rz(z,o4N,'positionId',0,e,s,gg)
_(r,o4N)
var c5N=_v()
_(r,c5N)
var o6N=_oz(z,2,e,s,gg)
var l7N=_gd(x[0],o6N,e_,d_)
if(l7N){
var a8N=_1z(z,1,e,s,gg) || {}
var cur_globalf=gg.f
c5N.wxXCkey=3
l7N(a8N,a8N,c5N,gg)
gg.f=cur_globalf
}
else _w(o6N,x[0],1,80)
var t9N=_n('mt-back')
_(r,t9N)
_ic(x[2],e_,x[0],e,s,r,gg);
c2N.pop()
h3N.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[x[2]]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx15_XC_11";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx15_XC_11();	if (__vd_version_info__.delayedGwx) __wxAppCode__['movie/pages/home/index.wxml'] = [$gwx15_XC_11, './movie/pages/home/index.wxml'];else __wxAppCode__['movie/pages/home/index.wxml'] = $gwx15_XC_11( './movie/pages/home/index.wxml' );
	;__wxRoute = "movie/pages/home/index";__wxRouteBegin = true;__wxAppCurrentFile__="movie/pages/home/index.js";define("movie/pages/home/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/objectSpread2"),t=require("../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("movie",{privacyMode:!0});require("../../scripts/movie.js"),require("../../scripts/user.js");var i=require("../../scripts/global.js"),o=require("../../scripts/page.js"),n=require("./_movie-cinema.js"),r=require("../../tpls/_select-bar.js"),c=e(e({},r),{},{_scrollTop:0,hasShownRedirect:!1,data:e({},r.data),val_cid:"c_movie_c0cko51r",onLoad:function(e){var o=this;if(e.redirect&&!this.hasShownRedirect)return this.indexRedirect(e);this.init(),this.on("refreshCinemas",(function(){n.getSelectCinemas()})),this.on("toggleSelectBar",(function(e){if(e&&o._scrollTop<215&&t.pageScrollTo){var n=215*i.$systemInfo.screenWidth/750*2;setTimeout((function(){return t.pageScrollTo({scrollTop:n})}),100)}})),c.val_val={custom:{city_id:i.getPropSafely("$location.city.id",i,1)}}},onShow:function(){i.getPropSafely("$location.city.id",i,!1)?this.init({needCity:!1}):this.hasShownRedirect&&this.init()},onPullDownRefresh:function(){n.render().then(t.stopPullDownRefresh,t.stopPullDownRefresh)},onReachBottom:function(){n.onReachBottom()},onPageScroll:function(e){var t=e.scrollTop;this._scrollTop=t},init:function(e){var t=this,o=i.loading.bind(i,!1);i.loading(!0),i.init(e).then((function(){return t.getSelectItems().catch((function(){})),n.init(t).render()})).then(o).catch(o)},indexRedirect:function(e){var i=this,o=e.redirect,n=decodeURIComponent(o);return t.navigateTo({url:n,complete:function(){i.hasShownRedirect=!0}})}});o(c);
},{isPage:true,isComponent:true,currentFile:'movie/pages/home/index.js'});require("movie/pages/home/index.js");