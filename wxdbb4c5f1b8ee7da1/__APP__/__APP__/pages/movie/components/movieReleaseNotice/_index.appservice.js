$gwx_XC_42=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_42 || [];
function gz$gwx_XC_42_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_42_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_42_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_42_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'releaseNoticeSwitch']])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_42_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_42_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_42=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_42=true;
var x=['./pages/movie/components/movieReleaseNotice/_index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_42_1()
var oJT=_v()
_(r,oJT)
if(_oz(z,0,e,s,gg)){oJT.wxVkey=1
}
oJT.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_42";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_42();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/movie/components/movieReleaseNotice/_index.wxml'] = [$gwx_XC_42, './pages/movie/components/movieReleaseNotice/_index.wxml'];else __wxAppCode__['pages/movie/components/movieReleaseNotice/_index.wxml'] = $gwx_XC_42( './pages/movie/components/movieReleaseNotice/_index.wxml' );
	;__wxRoute = "pages/movie/components/movieReleaseNotice/_index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/movie/components/movieReleaseNotice/_index.js";define("pages/movie/components/movieReleaseNotice/_index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var e=getApp();e.MovieComponent({properties:{closeReleaseNotice:{type:Boolean,value:!1},isCinema:{type:Boolean,value:!1},city:{type:Object,value:{}},isTop:{type:Boolean,value:!1},todayCloseType:{type:String,value:""},mvBid:{type:String,value:""},subscribeBid:{type:String,value:""},closeBid:{type:String,value:""}},options:{multipleSlots:!0},data:{closeNotice:!1,showText:"想知道疫情后电影上映时间吗？",releaseNoticeSwitch:!1},observers:{closeReleaseNotice:function(e){this.setData({closeNotice:e})},city:function(e){var t="想知道疫情后电影上映时间吗？";e&&e.nm&&e.nm.length<7&&(t="想知道疫情后，"+e.nm+"的电影上映时间吗？"),this.setData({showText:t})}},methods:{clickClose:function(){var t=this.data,i=t.isTop,s=t.todayCloseType;!i&&s&&e.set(s,!0,{expires:86400}),this.triggerEvent("closereleasenotice",i)},subscribeMessage:function(){var e=this,t=this.data.isTop;getApp().page().requestSubscribeMessage({tplKey:"release_notice",biz:"media",subscribeMsgCustomNav:!0}).catch((function(e){return e})).then((function(i){t&&e.triggerEvent("closereleasenotice",!0),i.success&&i.allAccept&&(e.triggerEvent("closereleasenotice",!1),e.uploadSubscribe())}))},uploadSubscribe:function(){var t=this.data.city;e.request().post("/review/user/movie/onlineremind/subscribe.json").send({uuid:e.$uuid,token:e.$user.token,userId:e.$user.userId,cityId:t.id,channelId:e.channelId}).host("api").end().catch((function(t){e.page().reportError(t)}))}},attached:function(){var t=this,i=this.data.city,s=e.get("release_notice_switch_"+i.id),o=function(e){if(e){var i=t.data.mvBid;t.stats("view",i)}t.setData({releaseNoticeSwitch:e},(function(){t.triggerEvent("setreleasenoticeswitch",e)}))};""!==s?o(s):e.request().get("/configInfo").query({key:"movie.releaseNoticeSwitch"}).end().then((function(t){var s=t.body||!1;e.set("release_notice_switch_"+i.id,s,{expires:600}),o(s)}))}})}();
},{isPage:false,isComponent:true,currentFile:'pages/movie/components/movieReleaseNotice/_index.js'});require("pages/movie/components/movieReleaseNotice/_index.js");