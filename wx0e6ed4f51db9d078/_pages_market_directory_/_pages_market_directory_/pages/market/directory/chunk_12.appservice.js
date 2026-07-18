$gwx33_XC_3=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx33_XC_3 || [];
function gz$gwx33_XC_3_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx33_XC_3_1)return __WXML_GLOBAL__.ops_cached.$gwx33_XC_3_1
__WXML_GLOBAL__.ops_cached.$gwx33_XC_3_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'navbarData']])
Z([3,'db_return_app'])
})(__WXML_GLOBAL__.ops_cached.$gwx33_XC_3_1);return __WXML_GLOBAL__.ops_cached.$gwx33_XC_3_1
}
__WXML_GLOBAL__.ops_set.$gwx33_XC_3=z;
__WXML_GLOBAL__.ops_init.$gwx33_XC_3=true;
var x=['./pages/market/directory/duobao/myyo.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx33_XC_3_1()
var bYE=_n('nav-bar')
_rz(z,bYE,'navbarData',0,e,s,gg)
_(r,bYE)
var oZE=_n('returnAppBtn')
_rz(z,oZE,'clazz',1,e,s,gg)
_(r,oZE)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx33_XC_3";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx33_XC_3();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/market/directory/duobao/myyo.wxml'] = [$gwx33_XC_3, './pages/market/directory/duobao/myyo.wxml'];else __wxAppCode__['pages/market/directory/duobao/myyo.wxml'] = $gwx33_XC_3( './pages/market/directory/duobao/myyo.wxml' );
	;__wxRoute = "pages/market/directory/duobao/myyo";__wxRouteBegin = true;__wxAppCurrentFile__="pages/market/directory/duobao/myyo.js";define("pages/market/directory/duobao/myyo.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../@babel/runtime/helpers/objectSpread2"),t=require("../../../../@babel/runtime/helpers/toConsumableArray"),a=require("../../../../@babel/runtime/helpers/regeneratorRuntime"),r=require("../../../../@babel/runtime/helpers/asyncToGenerator"),i=require("../../../../cwx/cwx.js"),n=require("./model");(0,i.CPage)({pageId:"10650084803",checkPerformance:!0,data:{env:i.__global.env,navbarData:{title:"潮YO币明细",showCapsule:1,showBack:1,showColor:0,bgTransparent:!0,iconColor:"white",titleColor:"white"},detailList:[],yoNumber:0,pageNo:1,pageSize:20},onLoad:function(e){var t=this;wx.hideShareMenu(),this.isfirstRender=!0,setTimeout((function(){wx.j("8Pa"),t.isfirstRender=!1}),1e3),e.loginToken||e.logintoken?i.cwx.dynamicLogin.subscribe((function(e){wx.j("xoU"),t.initData(),t.initYoNumber()})):(this.initData(),this.initYoNumber())},initYoNumber:function(){var e=this;return r(a().mark((function t(){var r;return a().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return wx.j("Jnj"),t.next=3,(0,n.fetch)("yoTicketNumQuery");case 3:0==(r=t.sent).errcode&&e.setData({yoNumber:r.yoTicketNum}),e.logTrace({type:"yoTicketNumQuery",res:r});case 6:case"end":return t.stop()}}),t)})))()},initData:function(){var e=this;return r(a().mark((function r(){var i,o,s;return a().wrap((function(a){for(;;)switch(a.prev=a.next){case 0:if(wx.j("Xi6"),!e.isLoading){a.next=3;break}return a.abrupt("return");case 3:return e.isLoading=!0,i=e.data.pageNo,a.next=7,(0,n.fetch)("yoTicketDetailQuery",{pageNo:i,pageSize:e.data.pageSize});case 7:o=a.sent,e.logTrace({type:"yoTicketDetailQuery",pageNo:i,pageSize:e.data.pageSize,res:o}),s=e.data.detailList,0==o.errcode&&e.setData({pageNo:i+1,detailList:[].concat(t(s),t(o.detailList))}),e.isLoading=!1;case 12:case"end":return a.stop()}}),r)})))()},onReachBottom:function(){this.initData()},onPageScroll:function(e){e.scrollTop>150?this.setData({"navbarData.bgTransparent":!1}):this.setData({"navbarData.bgTransparent":!0})},logTrace:function(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};wx.j("2C8");try{this.ubtTrace(225994,e({openid:i.cwx.cwx_mkt.openid},t))}catch(e){}}});
},{isPage:true,isComponent:true,currentFile:'pages/market/directory/duobao/myyo.js'});require("pages/market/directory/duobao/myyo.js");