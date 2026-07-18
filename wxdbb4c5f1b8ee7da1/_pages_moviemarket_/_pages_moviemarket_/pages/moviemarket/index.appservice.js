$gwx44_XC_0=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx44_XC_0 || [];
function gz$gwx44_XC_0_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx44_XC_0_1)return __WXML_GLOBAL__.ops_cached.$gwx44_XC_0_1
__WXML_GLOBAL__.ops_cached.$gwx44_XC_0_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'marketData']])
Z(z[0])
Z([[7],[3,'movieMarketId']])
Z([[2,'=='],[[7],[3,'status']],[1,'03']])
Z([3,'initData'])
Z([[2,'?:'],[[2,'=='],[[7],[3,'status']],[1,'01']],[1,1],[1,2]])
Z([[2,'||'],[[2,'=='],[[7],[3,'status']],[1,'01']],[[2,'=='],[[7],[3,'status']],[1,'02']]])
Z([[7],[3,'showSlideVerify']])
Z([3,'sliderVerifyEvent'])
Z([3,'slider'])
Z([3,'滑块验证'])
})(__WXML_GLOBAL__.ops_cached.$gwx44_XC_0_1);return __WXML_GLOBAL__.ops_cached.$gwx44_XC_0_1
}
__WXML_GLOBAL__.ops_set.$gwx44_XC_0=z;
__WXML_GLOBAL__.ops_init.$gwx44_XC_0=true;
var x=['./pages/moviemarket/index.wxml','/footer.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx44_XC_0_1()
var oB=e_[x[0]].j
var xC=_v()
_(r,xC)
if(_oz(z,0,e,s,gg)){xC.wxVkey=1
var fE=_mz(z,'market',['marketData',1,'movieMarketId',1],[],e,s,gg)
_(xC,fE)
}
var cF=_n('loading')
_rz(z,cF,'visible',3,e,s,gg)
_(r,cF)
var hG=_mz(z,'exception',['bindrefresh',4,'type',1,'visible',2],[],e,s,gg)
_(r,hG)
var oD=_v()
_(r,oD)
if(_oz(z,7,e,s,gg)){oD.wxVkey=1
var oH=_mz(z,'yoda-slider',['bind:sliderEvent',8,'id',1,'title',2],[],e,s,gg)
_(oD,oH)
}
_ic(x[1],e_,x[0],e,s,r,gg);
xC.wxXCkey=1
xC.wxXCkey=3
oD.wxXCkey=1
oD.wxXCkey=3
oB.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[x[1]]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx44_XC_0";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx44_XC_0();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/moviemarket/index.wxml'] = [$gwx44_XC_0, './pages/moviemarket/index.wxml'];else __wxAppCode__['pages/moviemarket/index.wxml'] = $gwx44_XC_0( './pages/moviemarket/index.wxml' );
	;__wxRoute = "pages/moviemarket/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/moviemarket/index.js";define("pages/moviemarket/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var t=Object.assign||function(t){for(var e=1;e<arguments.length;e++){var a=arguments[e];for(var o in a)Object.prototype.hasOwnProperty.call(a,o)&&(t[o]=a[o])}return t},e=require("./../../scripts/moviemarket"),a=require("../../components/market/_constant"),o=getApp();o.MoviePage({val_cid:"c_movie_17qen1fe",data:{status:a.PAGE_STATUS.loading,hasLoad:!1},onLoad:function(t){var e=this,a=t.movieMarketId;o.checkLogin((function(){e.initData(a)}),(function(){wx.goto("/pages/movie/index")}))},onShow:function(){var t=this.data,e=t.hasLoad,a=t.movieMarketId;e&&a&&this.initData(a)},changeStatus:function(t){this.setData({status:t})},initData:function(i){var r=this;e.Api.getMarketData(i).then((function(n){var s=n.success,m=n.data,u=t({},m);if(s){u.headImg=e.Util.formatImg(u.headImg),u.gifImgUrl=e.Util.formatImg(u.gifImgUrl||""),u.share_angle_format=e.Util.formatNum(u.shareNum),u.share_angle_icon=a.SHARE_ANGLE_GIFT,u.wish_angle_format=e.Util.formatNum(u.movie.wishNum),u.wish_angle_icon=o.getPropSafely("movie.myWishStatus",u,0)?a.WISH_ANGLE_ICONS[1]:a.WISH_ANGLE_ICONS[0],u.wishNum=o.getPropSafely("movie.wishNum",u,0),u.wishArr=u.movie.wishNum.toString().split(""),u.wishImg=0===o.getPropSafely("movie.myWishStatus",u,0)?a.WISH_IMGS[2]:a.WISH_IMGS[3],u.labInfo={activity_id:i,movie_id:o.getPropSafely("movie.movieId",u,""),activity_name:o.getPropSafely("movie.movieName",u,""),channelName:""},wx.setNavigationBarTitle({title:u.title||"电影营销活动"});var l=[],h=[];l.push("mainVideoModule"),1===u.buyButtonPosition?l.push("mainBtnModule"):l.unshift("mainBtnModule"),u.toolList&&u.toolList.length&&u.toolList.map((function(t){2!==t.toolType||h.length?1!==t.toolType||h.includes("voteModule")?0!=t.toolType||h.includes("voteModule")||(h.push("interateModule"),u.toolInteract=t):(u.toolVideo=t,h.push("interateVideoModule")):(h.push("voteModule"),u.toolVote=t)})),l=1===u.movieModuleSort?h.concat(l):l.concat(h),u.renderModuleArr=l,r.setData({hasLoad:!0,movieMarketId:i,marketData:u},(function(){r.changeStatus(a.PAGE_STATUS.success)}))}else r.changeStatus(a.PAGE_STATUS.page_err)})).catch((function(t){var e="networkError"===t.errType?a.PAGE_STATUS.net_err:a.PAGE_STATUS.page_err;r.changeStatus(e),r.reportError(t)}))},onShareAppMessage:function(){var t=this.data.marketData.share,e=void 0===t?{}:t,a=e.image,o=void 0===a?"":a,i=e.title;return{title:void 0===i?"":i,path:"/pages/moviemarket/index?movieMarketId="+this.data.movieMarketId,imageUrl:o}}})}();
},{isPage:true,isComponent:true,currentFile:'pages/moviemarket/index.js'});require("pages/moviemarket/index.js");