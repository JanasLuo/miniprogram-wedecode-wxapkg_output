$gwx6_XC_2=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx6_XC_2 || [];
function gz$gwx6_XC_2_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx6_XC_2_1)return __WXML_GLOBAL__.ops_cached.$gwx6_XC_2_1
__WXML_GLOBAL__.ops_cached.$gwx6_XC_2_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'isOne']])
Z([[2,'!'],[[7],[3,'isOne']]])
})(__WXML_GLOBAL__.ops_cached.$gwx6_XC_2_1);return __WXML_GLOBAL__.ops_cached.$gwx6_XC_2_1
}
__WXML_GLOBAL__.ops_set.$gwx6_XC_2=z;
__WXML_GLOBAL__.ops_init.$gwx6_XC_2=true;
var x=['./package2/components/newCarCard/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx6_XC_2_1()
var oD=_v()
_(r,oD)
if(_oz(z,0,e,s,gg)){oD.wxVkey=1
}
var fE=_v()
_(r,fE)
if(_oz(z,1,e,s,gg)){fE.wxVkey=1
}
oD.wxXCkey=1
fE.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx6_XC_2";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx6_XC_2();	if (__vd_version_info__.delayedGwx) __wxAppCode__['package2/components/newCarCard/index.wxml'] = [$gwx6_XC_2, './package2/components/newCarCard/index.wxml'];else __wxAppCode__['package2/components/newCarCard/index.wxml'] = $gwx6_XC_2( './package2/components/newCarCard/index.wxml' );
	;__wxRoute = "package2/components/newCarCard/index";__wxRouteBegin = true;__wxAppCurrentFile__="package2/components/newCarCard/index.js";define("package2/components/newCarCard/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../service/subscribe.js");Component({properties:{isOne:Boolean,cardObj:{type:Object,observer:function(e,i){0!=e.serieslist.length&&(e.serieslist.forEach((function(e){e.minprice==e.maxprice&&"暂无报价"!=e.price&&(e.price=(e.minprice/1e4).toFixed(2).toString()+"万")})),this.setData({cardObj:e}),this.observeriInquiry())}}},data:{},methods:{xundijia:function(e){var i="xs_iOS_9999999999_XCXXCYXCSS_0000_THmPB7KY",t=e.currentTarget.dataset.item,r=t.seriesid,s=t.position;getApp().inquiry({linkid:i,seriesid:r,position:s}),getApp().AH_STAT.Event.stat("evt","click","auto_link_enter_click",{linkid:i,seriesid:r,position:s})},seriesTap:function(e){var i=e.currentTarget.dataset.seriesid;wx.navigateTo({url:"/car-package/pages/series/index?seriesid=".concat(i)})},toConfig:function(e){var i=e.currentTarget.dataset.seriesid;wx.navigateTo({url:"/view/series/config?seriesid=".concat(i)})},toReview:function(){},toImages:function(e){var i=e.currentTarget.dataset,t=i.seriesid,r=i.seriesname;wx.navigateTo({url:"/car-package/pages/pic/list/index?seriesid=".concat(t,"&seriesname=").concat(r)})},toWhere:function(e){var i=e.currentTarget.dataset.newsid;wx.navigateTo({url:"/detailpackage/pages/original-article/index?objectid=".concat(i)})},observeriInquiry:function(e){var i=this;this.setData({list:e},(function(){i.__observerCard=wx.createIntersectionObserver(i,{observeAll:!0}),i.__observerCard.relativeToViewport({top:-80,bottom:-80}).observe(".xundijia-ren",(function(e){if(0!=e.intersectionRatio){var i=e.dataset.item,t=i.seriesid,r=i.position;getApp().AH_STAT.Event.stat("evt","show","auto_link_enter_show",{linkid:"xs_iOS_9999999999_XCXXCYXCSS_0000_THmPB7KY",position:r,seriesid:t})}}))}))},subscribe:function(i){getApp().AH_STAT.Event.stat("evt","show","autowx_newcar_order_click");var t=i.currentTarget.dataset.id;e.newSeriesInfoMinpro.subscribeProcessing({templateid:"1tJQRyrozia8QjoKw-G47NIj_Ty5hYIM_IJ0PSBhU5k",objectId:t,cityId:0,sourceid:14},(function(){}))}}});
},{isPage:false,isComponent:true,currentFile:'package2/components/newCarCard/index.js'});require("package2/components/newCarCard/index.js");