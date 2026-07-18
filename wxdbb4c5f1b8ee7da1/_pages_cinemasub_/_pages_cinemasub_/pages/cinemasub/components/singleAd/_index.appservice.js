$gwx28_XC_11=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx28_XC_11 || [];
function gz$gwx28_XC_11_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx28_XC_11_1)return __WXML_GLOBAL__.ops_cached.$gwx28_XC_11_1
__WXML_GLOBAL__.ops_cached.$gwx28_XC_11_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'show']])
})(__WXML_GLOBAL__.ops_cached.$gwx28_XC_11_1);return __WXML_GLOBAL__.ops_cached.$gwx28_XC_11_1
}
__WXML_GLOBAL__.ops_set.$gwx28_XC_11=z;
__WXML_GLOBAL__.ops_init.$gwx28_XC_11=true;
var x=['./pages/cinemasub/components/singleAd/_index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx28_XC_11_1()
var tMH=_v()
_(r,tMH)
if(_oz(z,0,e,s,gg)){tMH.wxVkey=1
}
tMH.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx28_XC_11";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx28_XC_11();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/cinemasub/components/singleAd/_index.wxml'] = [$gwx28_XC_11, './pages/cinemasub/components/singleAd/_index.wxml'];else __wxAppCode__['pages/cinemasub/components/singleAd/_index.wxml'] = $gwx28_XC_11( './pages/cinemasub/components/singleAd/_index.wxml' );
	;__wxRoute = "pages/cinemasub/components/singleAd/_index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/cinemasub/components/singleAd/_index.js";define("pages/cinemasub/components/singleAd/_index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var t=require("../../../../scripts/banner").maoyanBanner,e=require("../../../../constant/myt"),i=getApp();Component({properties:{bannerId:String,buyId:String,movieId:{type:Number||String,observer:function(t,e){e&&t!==e&&this.getAd()}},cinemaId:{type:Number||String,observer:function(t,e){e&&t!==e&&this.getAd()}},plistLen:Number},data:{},methods:{getAd:function(){var t=this.properties,e=t.cinemaId,n=void 0===e?"":e,a=t.movieId,o=void 0===a?"":a,d=t.bannerId,r=t.buyId,s=i.getPropSafely("$location.city.id",i,0),u=i.getPropSafely("$user.userId",i,0);if(n&&o){var h={cinemaId:n,movieId:o};d&&this.getBannerData(s,d,u,h),r&&this.getBuyData(s,r,u,h)}},getBannerData:function(e,i,n,a){var o=this;t(e,i,n,a).then((function(t){t&&t.length>0?(o.setData({ad:t[0],show:!0}),o.onShow(t[0],i)):o.setData({ad:null,show:!1})})).catch((function(t){o.setData({ad:null,show:!1})}))},getBuyData:function(e,i,n,a){var o=this;t(e,i,n,a).then((function(t){t&&t.length>0?(o.setData({buy:t[0]}),o.triggerEvent("showBuy",{showBuy:!0,buyImg:t[0].image||""}),o.properties.plistLen>0&&o.onShow(t[0],i)):(o.setData({buy:null}),o.triggerEvent("showBuy",{showBuy:!1,buyImg:""}))})).catch((function(t){o.setData({buy:null}),o.triggerEvent("showBanner",{showBanner:!1,buyImg:""})}))},goToAdDetail:function(){var t=this.properties,n=t.movieId,a=void 0===n?"":n,o=t.cinemaId,d=void 0===o?"":o,r=this.data,s=r.ad,u=r.bannerId,h=s.link,m=void 0===h?"":h;e.props.stats(e.mge_bid,{positionId:u,ad_id:s.adId,materialId:s.materialId,movie_id:a,cinema_id:d}),i.goto(m)},onShow:function(t,i){var n=this.properties,a=n.movieId,o=void 0===a?"":a,d=n.cinemaId,r=void 0===d?"":d,s=t.adId,u=void 0===s?"":s,h=t.materialId,m=void 0===h?"":h;e.props.stats("view",e.mpt_bid,{positionId:i,ad_id:u,materialId:m,movie_id:o,cinema_id:r})}},attached:function(){this.getAd()}})}();
},{isPage:false,isComponent:true,currentFile:'pages/cinemasub/components/singleAd/_index.js'});require("pages/cinemasub/components/singleAd/_index.js");