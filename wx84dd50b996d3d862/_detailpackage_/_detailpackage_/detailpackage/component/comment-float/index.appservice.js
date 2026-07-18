$gwx7_XC_9=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx7_XC_9 || [];
function gz$gwx7_XC_9_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx7_XC_9_1)return __WXML_GLOBAL__.ops_cached.$gwx7_XC_9_1
__WXML_GLOBAL__.ops_cached.$gwx7_XC_9_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'floatIconShow']])
})(__WXML_GLOBAL__.ops_cached.$gwx7_XC_9_1);return __WXML_GLOBAL__.ops_cached.$gwx7_XC_9_1
}
__WXML_GLOBAL__.ops_set.$gwx7_XC_9=z;
__WXML_GLOBAL__.ops_init.$gwx7_XC_9=true;
var x=['./detailpackage/component/comment-float/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx7_XC_9_1()
var bGB=_v()
_(r,bGB)
if(_oz(z,0,e,s,gg)){bGB.wxVkey=1
}
bGB.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx7_XC_9";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx7_XC_9();	if (__vd_version_info__.delayedGwx) __wxAppCode__['detailpackage/component/comment-float/index.wxml'] = [$gwx7_XC_9, './detailpackage/component/comment-float/index.wxml'];else __wxAppCode__['detailpackage/component/comment-float/index.wxml'] = $gwx7_XC_9( './detailpackage/component/comment-float/index.wxml' );
	;__wxRoute = "detailpackage/component/comment-float/index";__wxRouteBegin = true;__wxAppCurrentFile__="detailpackage/component/comment-float/index.js";define("detailpackage/component/comment-float/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/regeneratorRuntime"),t=require("../../../@babel/runtime/helpers/asyncToGenerator"),r=i(require("../../../requests/request.js")),n=i(require("../../../utils/debounce.js")),a=i(require("../../../service/user.js"));function i(e){return e&&e.__esModule?e:{default:e}}var s="xs_wxapp_9999999999_WXQCZJXCXXJYZHTC_0000_oSNG2QIq",o=0;Component({properties:{objectid:{type:Number,value:0},seriesid:{type:Number,value:0}},data:{floatIconShow:!1,popShow:!1,contentShow:!1,seriesList:[]},lifetimes:{attached:function(){this.getRecommendSeries()}},pageLifetimes:{show:function(){var e=getCurrentPages(),t=e[e.length-1].data.selectedSpec;if(t){var r=t.brandid,n=t.seriesid,a=t.specid;return this.toBaoyangInquiry(r,n,a),this.handlePopupHide(),void(e[e.length-1].data.selectedSpec="")}}},methods:{handlePopupShow:(0,n.default)((function(){var e=this;o&&clearTimeout(o),this.setData({popShow:!0},(function(){setTimeout((function(){e.setData({contentShow:!0})}),100)}))}),300),handlePopupHide:(0,n.default)((function(){var e=this;o&&clearTimeout(o),this.setData({contentShow:!1},(function(){o=setTimeout((function(){e.setData({popShow:!1}),clearTimeout(o)}),200)}))}),300),moveViewClick:function(){o&&clearTimeout(o)},toSelectSpec:(0,n.default)((function(){wx.navigateTo({url:"/publicPackage/pages/selectBrand/index"})}),300),seriesClick:(0,n.default)((function(e){var t=e.currentTarget.dataset.item;this.toBaoyangInquiry(t.brandId,t.seriesId)}),300),toBaoyangInquiry:function(){var e=arguments.length>1&&void 0!==arguments[1]?arguments[1]:0;getApp().ah_stat().Event.stat("evt","click","auto_link_enter_click",{linkid:s,seriesid:e})},getRecommendSeries:function(){var n=this;return t(e().mark((function t(){var i,s,u,c,l;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return i=a.default.getUser()||{},s=i.userid||0,u={data:{athmUserId:s,carcaseId:n.data.objectid,caseSeriesIds:n.data.seriesid,fromSeriesClub:0}},e.prev=3,e.next=6,r.default.getCommentDetailSeries(u);case 6:if(!(c=e.sent).returncode&&c.result&&0!==c.result.length){e.next=9;break}throw c;case 9:return e.next=11,n.handlePngImage(c.result);case 11:l=e.sent,n.setData({floatIconShow:!0,seriesList:l},(function(){o=setTimeout((function(){n.handlePopupShow(),o=setTimeout((function(){n.handlePopupHide()}),5e3)}),5e3)})),e.next=18;break;case 15:e.prev=15,e.t0=e.catch(3),console.error(e.t0);case 18:case"end":return e.stop()}}),t,null,[[3,15]])})))()},handlePngImage:function(n){return t(e().mark((function t(){var a,i;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return a=null,e.prev=1,e.next=4,r.default.getSeriesParamBySerieslist({data:{serieslist:n.map((function(e){return e.seriesId})).join(",")}});case 4:i=e.sent,a=n.map((function(e){var t=i.result.filter((function(t){return t.id===e.seriesId}));if(t.length)try{e.seriesImg=t[0].pnglogo}catch(e){}return e})),e.next=11;break;case 8:e.prev=8,e.t0=e.catch(1),console.error(e.t0);case 11:return e.abrupt("return",a);case 12:case"end":return e.stop()}}),t,null,[[1,8]])})))()}}});
},{isPage:false,isComponent:true,currentFile:'detailpackage/component/comment-float/index.js'});require("detailpackage/component/comment-float/index.js");