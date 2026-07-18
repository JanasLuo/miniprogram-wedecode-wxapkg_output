$gwx35_XC_209=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx35_XC_209 || [];
function gz$gwx35_XC_209_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx35_XC_209_1)return __WXML_GLOBAL__.ops_cached.$gwx35_XC_209_1
__WXML_GLOBAL__.ops_cached.$gwx35_XC_209_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'photos']])
Z([3,'index'])
Z([3,'widthFix'])
Z([[6],[[7],[3,'item']],[3,'url']])
})(__WXML_GLOBAL__.ops_cached.$gwx35_XC_209_1);return __WXML_GLOBAL__.ops_cached.$gwx35_XC_209_1
}
__WXML_GLOBAL__.ops_set.$gwx35_XC_209=z;
__WXML_GLOBAL__.ops_init.$gwx35_XC_209=true;
var x=['./hotel/pages/poi/pages/poiAlbum/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx35_XC_209_1()
var cFMC=_v()
_(r,cFMC)
var hGMC=function(cIMC,oHMC,oJMC,gg){
var aLMC=_mz(z,'image',['mode',2,'src',1],[],cIMC,oHMC,gg)
_(oJMC,aLMC)
return oJMC
}
cFMC.wxXCkey=4
_2z(z,0,hGMC,e,s,gg,cFMC,'item','index','index')
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx35_XC_209";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx35_XC_209();	if (__vd_version_info__.delayedGwx) __wxAppCode__['hotel/pages/poi/pages/poiAlbum/index.wxml'] = [$gwx35_XC_209, './hotel/pages/poi/pages/poiAlbum/index.wxml'];else __wxAppCode__['hotel/pages/poi/pages/poiAlbum/index.wxml'] = $gwx35_XC_209( './hotel/pages/poi/pages/poiAlbum/index.wxml' );
	;__wxRoute = "hotel/pages/poi/pages/poiAlbum/index";__wxRouteBegin = true;__wxAppCurrentFile__="hotel/pages/poi/pages/poiAlbum/index.js";define("hotel/pages/poi/pages/poiAlbum/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("hotel",{privacyMode:!0}),o=require("../../../../../npm/@mtfe/archer/dist/es6/index.js").page,e=require("../../../../npm/@nibfe/hotel-mini-programs-nifty/dist/nifty.esm-bundler.js"),i=require("../../../../npm/@nibfe/hotel-mini-programs-sdk/dist/sdk.esm-bundler.js"),a=e.Nifty.Core.env.getEnv().hostEnv,n=e.Nifty.Core.config.getConfig().api,r=e.Nifty.Core.config.getConfig().prefix[a],s=e.Nifty.Core.httpClient;(0,i.monitorPage)({data:{indicatorDots:!1,autoplay:!1,interval:1e3,duration:300},onLoad:function(t){this.setData({poiId:t.poiId,poiName:t.poiName||"",src:t.src,picIndex:t.index,limit:t.limit,pickType:t.type||"all",bookRoomPhotos:t.bookRoomPhotos||""})},onReady:function(){this.getImages()},getImages:function(){var o=this.data.src;"bookroomdetail"===o?this.getFromBookRoomDetail():(t.showToast({title:"加载中",icon:"loading"}),"poi"===o?this.getFromPoi():"commentdetail"===o&&this.getFromComment())},getFromPoi:function(){var o=this,e=n.poi+"/group/v1/poi/"+o.data.poiId+"/imgs";s.curl({url:e,data:{classified:!0,utm_term:"8.7.0",version_name:"8.7.0"},header:{"Content-Type":"application/json"},method:"GET",success:function(t){for(var e=t.data.data||[],i=[],a=0;a<e.length;a++)i=i.concat(e[a].imgs);for(var n=[],r=0;r<i.length;r++)for(var s=0;s<i[r].count;s++)n.push({imgDesc:i[r].imgDesc,url:i[r].urls[s].replace(/w.h/,"440.0")});o.setData({photos:n})},fail:function(t){return t},complete:function(){t.hideToast()}})},getFromComment:function(){var o=this;s.curl({url:n.comments+"/api/v2/comments/biz/reviewList",method:"POST",data:{referid:o.data.poiId,limit:o.data.limit,start:0,filterid:"all"!==o.data.pickType?1e3:800,keyword:"",querytype:4},header:{"content-type":"application/x-www-form-urlencoded"},success:function(t){var e=(t.data.Data||{List:[]}).List,i=[];e.map((function(t){t.Pictures.length&&t.Pictures.forEach((function(t){i.push({url:t.BigUrl})}));return i})),o.setData({photos:i})},fail:function(t){return t},complete:function(){t.hideToast()}})},getFromBookRoomDetail:function(){var t=decodeURIComponent(this.data.bookRoomPhotos).split(","),o=[];t.forEach((function(t){o.push({url:decodeURIComponent(t)})})),this.setData({photos:o})},onShareAppMessage:function(){var t=this.data.poiName,o=this.data.poiId;return{title:""+t,desc:t+"，预订成功后100%有房",path:r+"/pages/poi/pages/index/index?poiId="+o}}},o);
},{isPage:true,isComponent:true,currentFile:'hotel/pages/poi/pages/poiAlbum/index.js'});require("hotel/pages/poi/pages/poiAlbum/index.js");