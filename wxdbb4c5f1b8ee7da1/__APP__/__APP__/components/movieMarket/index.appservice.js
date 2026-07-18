$gwx_XC_16=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_16 || [];
function gz$gwx_XC_16_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_16_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_16_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_16_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'showMarket']])
Z([[7],[3,'marketData']])
Z(z[1])
Z([3,'homeMarket'])
Z([[7],[3,'movieMarketId']])
Z([[2,'=='],[[7],[3,'status']],[1,'03']])
Z([3,'initData'])
Z([[2,'?:'],[[2,'=='],[[7],[3,'status']],[1,'01']],[1,1],[1,2]])
Z([[2,'||'],[[2,'=='],[[7],[3,'status']],[1,'01']],[[2,'=='],[[7],[3,'status']],[1,'02']]])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_16_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_16_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_16=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_16=true;
var x=['./components/movieMarket/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_16_1()
var o8K=_v()
_(r,o8K)
if(_oz(z,0,e,s,gg)){o8K.wxVkey=1
var x9K=_v()
_(o8K,x9K)
if(_oz(z,1,e,s,gg)){x9K.wxVkey=1
var o0K=_mz(z,'market',['marketData',2,'marketType',1,'movieMarketId',2],[],e,s,gg)
_(x9K,o0K)
}
var fAL=_n('loading')
_rz(z,fAL,'visible',5,e,s,gg)
_(o8K,fAL)
var cBL=_mz(z,'exception',['bindrefresh',6,'type',1,'visible',2],[],e,s,gg)
_(o8K,cBL)
x9K.wxXCkey=1
x9K.wxXCkey=3
}
o8K.wxXCkey=1
o8K.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_16";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_16();	if (__vd_version_info__.delayedGwx) __wxAppCode__['components/movieMarket/index.wxml'] = [$gwx_XC_16, './components/movieMarket/index.wxml'];else __wxAppCode__['components/movieMarket/index.wxml'] = $gwx_XC_16( './components/movieMarket/index.wxml' );
	;__wxRoute = "components/movieMarket/index";__wxRouteBegin = true;__wxAppCurrentFile__="components/movieMarket/index.js";define("components/movieMarket/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";function e(e){return function(){var t=e.apply(this,arguments);return new Promise((function(e,a){return function r(o,i){try{var n=t[o](i),s=n.value}catch(e){return void a(e)}if(!n.done)return Promise.resolve(s).then((function(e){r("next",e)}),(function(e){r("throw",e)}));e(s)}("next")}))}}var t=Object.assign||function(e){for(var t=1;t<arguments.length;t++){var a=arguments[t];for(var r in a)Object.prototype.hasOwnProperty.call(a,r)&&(e[r]=a[r])}return e},a=require("../../scripts/utils"),r=require("../../scripts/moviemarket"),o=require("../../components/market/_constant"),i=getApp();i.MovieComponent({properties:{feedChannel:{type:Object}},data:{marketObject:{}},methods:{initData:function(){var n=this,s=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"",u=arguments.length>1&&void 0!==arguments[1]?arguments[1]:"";return e(regeneratorRuntime.mark((function e(){var m,c,l,h,v;return regeneratorRuntime.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:m=n.data,c=m.channelName,l=void 0===c?"":c,h=m.movieMarketId,v=m.marketObject,s=s||l,h=u||h,r.Api.getMarketData(h).then((function(e){var u=e.success,m=e.data,c=t({},m);if(u){c.headImg=r.Util.formatImg(c.headImg),c.gifImgUrl=r.Util.formatImg(c.gifImgUrl||""),c.share_angle_format=r.Util.formatNum(c.shareNum),c.share_angle_icon=o.SHARE_ANGLE_GIFT,c.wish_angle_format=r.Util.formatNum(c.movie.wishNum),c.wish_angle_icon=i.getPropSafely("movie.myWishStatus",c,0)?o.WISH_ANGLE_ICONS[1]:o.WISH_ANGLE_ICONS[0],c.wishNum=c.movie.wishNum,c.wishArr=c.movie.wishNum.toString().split(""),c.wishImg=0===i.getPropSafely("movie.myWishStatus",c,0)?o.WISH_IMGS[2]:o.WISH_IMGS[3],c.labInfo={activity_id:h,movie_id:i.getPropSafely("movie.movieId",c,""),activity_name:i.getPropSafely("movie.movieName",c,""),channel:s};var l=[],d=[];l.push("mainVideoModule"),1===c.buyButtonPosition?l.push("mainBtnModule"):l.unshift("mainBtnModule"),c.toolList&&c.toolList.length&&c.toolList.map((function(e){2!==e.toolType||d.length?1!==e.toolType||d.includes("voteModule")?0!=e.toolType||d.includes("voteModule")||(d.push("interateModule"),c.toolInteract=e):(c.toolVideo=e,d.push("interateVideoModule")):(d.push("voteModule"),c.toolVote=e)})),l=1===c.movieModuleSort?d.concat(l):l.concat(d),c.renderModuleArr=l;var f=c.share,g=void 0===f?{}:f,p=i.get("_movie_market_share_info_"+h);p&&(0,a.isObjectPropEqual)(g,p)||i.set("_movie_market_share_info_"+h,g,{expires:86400}),v[h]=c,n.setData({movieMarketId:h,marketData:c,marketObject:v},(function(){n.changeStatus(o.PAGE_STATUS.success)}))}else n.changeStatus(o.PAGE_STATUS.page_err)})).catch((function(e){var t="networkError"===e.errType?o.PAGE_STATUS.net_err:o.PAGE_STATUS.page_err;n.changeStatus(t),n.reportError(e)}));case 4:case"end":return e.stop()}}),e,n)})))()},changeStatus:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:o.PAGE_STATUS.success;this.setData({status:e})}},observers:{feedChannel:function(e){var t=this;if(e){var a=e.pageType,r=void 0===a?"":a,i=e.marketingId,n=void 0===i?"":i,s=e.name,u=void 0===s?"":s;if("marketing"===r&&n){var m=this.data.marketObject,c="首页"+u;this.setData({showMarket:!0,channelName:c,marketData:null},(function(){m[n]?t.setData({status:o.PAGE_STATUS.success,movieMarketId:n,marketData:m[n]}):(t.setData({status:o.PAGE_STATUS.loading,movieMarketId:n}),t.initData(c,n))}))}else this.setData({showMarket:!1})}}}})}();
},{isPage:false,isComponent:true,currentFile:'components/movieMarket/index.js'});require("components/movieMarket/index.js");