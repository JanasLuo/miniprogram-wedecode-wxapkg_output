$gwx_XC_17=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_17 || [];
function gz$gwx_XC_17_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_17_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_17_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_17_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'bannerItems']])
Z([3,'index'])
Z([3,'item'])
Z([[7],[3,'displayBanner']])
Z([3,'navigateToPage'])
Z([3,'banner-container'])
Z([[7],[3,'item']])
Z([3,'img'])
Z([3,'widthFix'])
Z([[6],[[6],[[7],[3,'item']],[3,'materialMap']],[3,'imgUrl']])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_17_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_17_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_17=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_17=true;
var x=['./index/components/component-zt-banner/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_17_1()
var c5G=_v()
_(r,c5G)
var o6G=function(a8G,l7G,t9G,gg){
var bAH=_v()
_(t9G,bAH)
if(_oz(z,3,a8G,l7G,gg)){bAH.wxVkey=1
var oBH=_mz(z,'view',['bind:tap',4,'class',1,'data-item',2],[],a8G,l7G,gg)
var xCH=_mz(z,'image',['class',7,'mode',1,'src',2],[],a8G,l7G,gg)
_(oBH,xCH)
_(bAH,oBH)
}
bAH.wxXCkey=1
bAH.wxXCkey=3
return t9G
}
c5G.wxXCkey=4
_2z(z,0,o6G,e,s,gg,c5G,'item','index','index')
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_17";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_17();	if (__vd_version_info__.delayedGwx) __wxAppCode__['index/components/component-zt-banner/index.wxml'] = [$gwx_XC_17, './index/components/component-zt-banner/index.wxml'];else __wxAppCode__['index/components/component-zt-banner/index.wxml'] = $gwx_XC_17( './index/components/component-zt-banner/index.wxml' );
	;__wxRoute = "index/components/component-zt-banner/index";__wxRouteBegin = true;__wxAppCurrentFile__="index/components/component-zt-banner/index.js";define("index/components/component-zt-banner/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/interopRequireDefault").default,r=require("../../../@babel/runtime/helpers/objectSpread2"),t=require("../../../@babel/runtime/helpers/regeneratorRuntime"),n=require("../../../@babel/runtime/helpers/asyncToGenerator"),a=require("../../../utils/find-page.js"),i=e(require("../../../utils/home-prefetch-req.js")),s=require("../../../utils/pt-report.js"),o=require("../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("index",{privacyMode:!0,monitorMode:!0}),u=require("../../../npm/@mtfe/mt-weapp-sdks/index.js").event,c=require("../../../npm/@analytics/wechat-sdk/lib/index.js"),d=require("../../../utils/index-storage-manager.js"),f=d.CACHE_KEYS,h=d.getIndexStorage;Component({data:{displayBanner:!1,bannerItems:[]},lifetimes:{attached:function(){this.curComponentPageCase=(0,a.findPage)(this),this.getCacheData(),this.listenRefresh()},detached:function(){this.refreshCb&&u.off("pt-index-refresh",this.refreshCb)}},pageLifetimes:{show:function(){var e=this;this.getBannerInfo().then((function(r){e.updateInfo(r)}))}},methods:{getCacheData:function(){try{var e=h(f.zt_banner);e&&e.display&&this.setData({displayBanner:!0,bannerItems:e.resources||[]})}catch(e){}},listenRefresh:function(){var e=this;this.refreshCb=n(t().mark((function r(){return t().wrap((function(r){for(;;)switch(r.prev=r.next){case 0:e.getBannerInfo().then((function(r){e.updateInfo(r)}));case 1:case"end":return r.stop()}}),r)}))),u.on("pt-index-refresh",this.refreshCb.bind(this))},getBannerInfo:function(){return n(t().mark((function e(){var r,n;return t().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(!i.default.requestFuncPre){e.next=9;break}return e.next=3,i.default.requestFuncPre();case 3:if(e.t0=e.sent,e.t0){e.next=6;break}e.t0={};case 6:return r=e.t0,n=r.data,e.abrupt("return",n);case 9:return e.abrupt("return","");case 10:case"end":return e.stop()}}),e)})))()},updateInfo:function(e){var r=this;if(e)if(e.data.homePageBanner&&e.data.homePageBanner.display&&e.data.homePageBanner.resources.length){var t=e.data.homePageBanner.resources;this.recordRender||((0,s.recordAction)("index_zt_banner_render",{type:"render"}),this.recordRender=!0),this.setData({displayBanner:!0,bannerItems:t},(function(){(0,s.reduceAction)("index_zt_banner_render",{type:"render",val:1}),t.forEach((function(e){r.viewReport(e)}))}))}else this.setData({displayBanner:!1})},navigateToPage:function(e){(0,s.recordAction)("index_zt_banner_click",{type:"navigate"});var r=(e.currentTarget&&e.currentTarget.dataset).item,t=(r&&r.materialMap||{}).target,n=void 0===t?"":t;o.navigateTo({url:n}),this.recordClick(r)},recordClick:function(e){var t=this.getReportInfo(e);c.setTagWithCtx(this.curComponentPageCase,"group",{c_qan50600:r({bid:"b_group_vcrqq55t_mc"},t)}),c.moduleClick("b_group_vcrqq55t_mc",t)},getReportInfo:function(e){return{exchange_resource_id:e.resourceId||"-999",trace_id:e.monitor&&e.monitor.eventTracking||"-999"}},viewReport:function(e){c.moduleView("b_group_vcrqq55t_mv",r({},this.getReportInfo(e)))}}});
},{isPage:false,isComponent:true,currentFile:'index/components/component-zt-banner/index.js'});require("index/components/component-zt-banner/index.js");