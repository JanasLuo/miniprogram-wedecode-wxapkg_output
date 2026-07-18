$gwx1_XC_19=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx1_XC_19 || [];
function gz$gwx1_XC_19_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_XC_19_1)return __WXML_GLOBAL__.ops_cached.$gwx1_XC_19_1
__WXML_GLOBAL__.ops_cached.$gwx1_XC_19_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([1,true])
Z(z[0])
Z([[7],[3,'navigationHidden']])
Z([3,'选择车型'])
Z([3,'reloadData'])
Z([[7],[3,'networkAwait']])
Z([[7],[3,'networkFailed']])
})(__WXML_GLOBAL__.ops_cached.$gwx1_XC_19_1);return __WXML_GLOBAL__.ops_cached.$gwx1_XC_19_1
}
__WXML_GLOBAL__.ops_set.$gwx1_XC_19=z;
__WXML_GLOBAL__.ops_init.$gwx1_XC_19=true;
var x=['./publicPackage/pages/selectMotoSpec/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx1_XC_19_1()
var cXD=_mz(z,'app-navigation',['back',0,'home',1,'navigationHidden',1,'title',2],[],e,s,gg)
_(r,cXD)
var hYD=_mz(z,'pageLoading',['bind:reload',4,'networkAwait',1,'networkFailed',2],[],e,s,gg)
_(r,hYD)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx1_XC_19";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx1_XC_19();	if (__vd_version_info__.delayedGwx) __wxAppCode__['publicPackage/pages/selectMotoSpec/index.wxml'] = [$gwx1_XC_19, './publicPackage/pages/selectMotoSpec/index.wxml'];else __wxAppCode__['publicPackage/pages/selectMotoSpec/index.wxml'] = $gwx1_XC_19( './publicPackage/pages/selectMotoSpec/index.wxml' );
	;__wxRoute = "publicPackage/pages/selectMotoSpec/index";__wxRouteBegin = true;__wxAppCurrentFile__="publicPackage/pages/selectMotoSpec/index.js";define("publicPackage/pages/selectMotoSpec/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/regeneratorRuntime"),t=require("../../../@babel/runtime/helpers/asyncToGenerator"),a=require("../../../@babel/runtime/helpers/objectSpread2"),r=n(require("../../../requests/request")),s=n(require("../../../utils/util")),i=n(require("../../../service/favorite.js"));function n(e){return e&&e.__esModule?e:{default:e}}Page({data:{specList:[],networkAwait:!0,networkFailed:!1},onShow:function(){this.setData({navigationHidden:!1,navigationBarHeight:getApp().globalData.navigationBarHeight})},onLoad:function(e){this.setData(a({},e)),this.GetMotoSpecList()},reloadData:function(){this.GetMotoSpecList()},tapSpec:function(e){var t=e.currentTarget.dataset.item;t.seriesid=this.data.seriesid,t.seriesname=this.data.seriesName,t.specid=t.id,t.specname=t.name,t.price=t.specprice,t.name="".concat(this.data.seriesName||this.data.name," ").concat(t.name),t.outPrice=s.default.outputdollars(t.specprice);var a=this.data.openFrom,r={pageLength:"pk"===a?4:2,delta:"pk"===a?3:1},n=getCurrentPages();n[n.length-r.pageLength].setData({selectedSpec:t}),i.default.putMotoContrast({id:t.id,seriesid:parseInt(this.data.seriesid),seriesname:this.data.seriesName,specid:parseInt(t.id),specname:t.name,specprice:t.specprice,state:t.state}),wx.navigateBack({delta:r.delta})},GetMotoSpecList:function(){var s=this;return t(e().mark((function t(){var i,n,c;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return i=s.data.seriesid,e.prev=1,e.next=4,r.default.getMotoSpecGroupList({data:{seriesid:i}});case 4:if(0===(n=e.sent).returncode){e.next=7;break}return e.abrupt("return");case 7:n.result.yearlist.reverse(),c=[],n.result.yearlist.map((function(e){e.speclist.map((function(e){c.push(a({},e))}))})),s.setData({specList:c,networkAwait:!1}),e.next=17;break;case 13:e.prev=13,e.t0=e.catch(1),console.error(e.t0),s.setData({networkAwait:!1,networkFailed:!0});case 17:case"end":return e.stop()}}),t,null,[[1,13]])})))()}});
},{isPage:true,isComponent:true,currentFile:'publicPackage/pages/selectMotoSpec/index.js'});require("publicPackage/pages/selectMotoSpec/index.js");