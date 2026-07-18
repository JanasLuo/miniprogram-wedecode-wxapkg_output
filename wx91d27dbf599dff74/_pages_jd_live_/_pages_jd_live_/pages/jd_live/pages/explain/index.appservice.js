$gwx83_XC_50=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx83_XC_50 || [];
function gz$gwx83_XC_50_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx83_XC_50_1)return __WXML_GLOBAL__.ops_cached.$gwx83_XC_50_1
__WXML_GLOBAL__.ops_cached.$gwx83_XC_50_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'!'],[[2,'!'],[[6],[[7],[3,'pullFlow']],[3,'liveId']]]])
Z([[7],[3,'live']])
Z([[7],[3,'product']])
Z([[7],[3,'pullFlow']])
Z([[7],[3,'explainVideo']])
})(__WXML_GLOBAL__.ops_cached.$gwx83_XC_50_1);return __WXML_GLOBAL__.ops_cached.$gwx83_XC_50_1
}
__WXML_GLOBAL__.ops_set.$gwx83_XC_50=z;
__WXML_GLOBAL__.ops_init.$gwx83_XC_50=true;
var x=['./pages/jd_live/pages/explain/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx83_XC_50_1()
var c4L=_v()
_(r,c4L)
if(_oz(z,0,e,s,gg)){c4L.wxVkey=1
var h5L=_mz(z,'explain',['live',1,'product',1,'pullFlow',2,'videoUrl',3],[],e,s,gg)
_(c4L,h5L)
}
c4L.wxXCkey=1
c4L.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx83_XC_50";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx83_XC_50();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/jd_live/pages/explain/index.wxml'] = [$gwx83_XC_50, './pages/jd_live/pages/explain/index.wxml'];else __wxAppCode__['pages/jd_live/pages/explain/index.wxml'] = $gwx83_XC_50( './pages/jd_live/pages/explain/index.wxml' );
	;__wxRoute = "pages/jd_live/pages/explain/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/jd_live/pages/explain/index.js";define("pages/jd_live/pages/explain/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function e(e){return e&&e.__esModule?e:{default:e}}var t=require("../../../../bases/page"),a=require("../../api/common"),i=e(require("../../utils/jumpUtils")),o=e(require("../../utils/mping"));new t.JDPage({data:{pullFlow:{},live:{},product:{},explainVideo:""},onLoad:function(e){var t=this,a=this.getOpenerEventChannel();console.log("explain page",e),"1"===e.inner?a.on("sendExplainDataOnLoad",function(e){var a=e.pullFlow,i=e.live,o=e.product,n=o.explain,l=void 0===n?{}:n;t.setData({pullFlow:a,live:i,product:o,explainVideo:l.videoUrl})}):this.fetchData()},onReady:function(){wx.showToast({title:"您正在查看主播刚刚讲解过的画面",icon:"none"})},onShow:function(){var e=this.getMdPageParam();o.default.pv({pageId:"WJDLive_ExplainVideo",pparam:e})},onHide:function(){o.default.pageUnload()},onUnload:function(){o.default.pageUnload()},onPullDownRefresh:function(){},onReachBottom:function(){},onShareAppMessage:function(){var e=this.data.product,t=this.options,a=t.liveId,o=t.sku;return{title:"主播刚介绍了这个商品，还不错哟，推荐给你~",path:i.default.getUrl("explain",{liveId:a,sku:o}),imageUrl:e&&e.img||""}},fetchLiveDetailToM:function(e,t){var i=this;(0,a.liveDetailToM)({liveId:e,sku:t,isNeedVideo:!0}).then(function(e){var t=e.code,o=e.subCode,n=e.data;if(t===a.SUCCESS_CODE&&o===a.SUCCESS_CODE&&n){var l=n.newPopupSku;i.setData({live:n,product:l})}})},fetchImmedeatePlayToM:function(e,t){var i=this;(0,a.getImmedeatePlayToM)({liveId:e,sku:t}).then(function(e){var t=e.code,o=e.subCode,n=e.data;if(t===a.SUCCESS_CODE&&o===a.SUCCESS_CODE&&n){var l=n.skuVideoUrl;i.setData({pullFlow:n,explainVideo:l})}})},fetchData:function(){var e=this.options,t=e.liveId,a=e.sku;this.fetchLiveDetailToM(t,a),this.fetchImmedeatePlayToM(t,a)},getMdPageParam:function(){var e=this.options;return e.liveId+"_"+e.sku}});
},{isPage:true,isComponent:true,currentFile:'pages/jd_live/pages/explain/index.js'});require("pages/jd_live/pages/explain/index.js");