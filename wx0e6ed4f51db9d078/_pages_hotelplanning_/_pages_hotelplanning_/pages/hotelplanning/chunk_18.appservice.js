$gwx21_XC_10=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx21_XC_10 || [];
function gz$gwx21_XC_10_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx21_XC_10_1)return __WXML_GLOBAL__.ops_cached.$gwx21_XC_10_1
__WXML_GLOBAL__.ops_cached.$gwx21_XC_10_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx21_XC_10_1);return __WXML_GLOBAL__.ops_cached.$gwx21_XC_10_1
}
__WXML_GLOBAL__.ops_set.$gwx21_XC_10=z;
__WXML_GLOBAL__.ops_init.$gwx21_XC_10=true;
var x=['./pages/hotelplanning/router/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx21_XC_10_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx21_XC_10";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx21_XC_10();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/hotelplanning/router/index.wxml'] = [$gwx21_XC_10, './pages/hotelplanning/router/index.wxml'];else __wxAppCode__['pages/hotelplanning/router/index.wxml'] = $gwx21_XC_10( './pages/hotelplanning/router/index.wxml' );
	;__wxRoute = "pages/hotelplanning/router/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/hotelplanning/router/index.js";define("pages/hotelplanning/router/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/interopRequireDefault").default;require("../../../@babel/runtime/helpers/Arrayincludes");var r=require("../../../@babel/runtime/helpers/regeneratorRuntime"),t=require("../../../@babel/runtime/helpers/asyncToGenerator"),n=require("../../../cwx/cwx.js"),a=e(require("../common/trace/smztrace")),i=e(require("../common/apis/restapi")),c=e(require("../common/utils/util"));(0,n.CPage)({pageId:"10650026882",data:{},showLoading:function(e){wx.j("0mz"),wx.showToast({title:e||"加载中",icon:"loading",duration:2e4,mask:!0})},hideLoading:function(){wx.j("aQY"),wx.hideToast()},goToHotelList:function(){wx.j("RGz"),n.cwx.reLaunch({url:"/pages/hotelsearch/list/index?sourcefromtag=hotelplanning"})},onLoad:function(e){var a=this;return t(r().mark((function t(){var i,o,u,s,l,d,p;return r().wrap((function(r){for(;;)switch(r.prev=r.next){case 0:if(i=a,(o=e||{}).allianceid,o.sid,u=o.source,o.appid,o.path,o.query,o.a,o.officialuid,s=o.hotelid,l=o.q,d=o.appscan,"yunji"!==u||!s){r.next=5;break}return a.getWechatUrl({originUrl:"https://m.ctrip.com/events/w/".concat(s,".html?source=yunji")}),r.abrupt("return");case 5:if(l){r.next=9;break}return c.default.logException(a,1,"withoutQUrl",a.pageId),a.goToHotelList(),r.abrupt("return");case 9:p={originUrl:decodeURIComponent(l),scene:n.cwx.scene+"",appscan:d?"1":"0"},d?n.cwx.dynamicLogin.subscribe((function(e){wx.j("S39"),i.getWechatUrl(p)})):i.getWechatUrl(p);try{a.ubtDevTrace&&a.ubtDevTrace("d_HTL_WX_router_source",e)}catch(e){}case 12:case"end":return r.stop()}}),t)})))()},getWechatUrl:function(e){var o=this;return t(r().mark((function t(){var u,s,l;return r().wrap((function(r){for(;;)switch(r.prev=r.next){case 0:return wx.j("uOY"),o.showLoading("...请稍后"),r.next=4,i.default.getWechatUrl(e);case 4:if(r.t0=r.sent,r.t0){r.next=7;break}r.t0={};case 7:if(s=r.t0,o.hideLoading(),"Success"!==(null==s||null===(u=s.ResponseStatus)||void 0===u?void 0:u.Ack)){r.next=14;break}return(l=(null==s?void 0:s.wechatUrl)||"").includes("guidelogin")&&a.default.traceGuideLoginPage(o,{sourceid:n.cwx.scene,cid:n.cwx.clientID}),n.cwx.redirectTo({url:l}),r.abrupt("return");case 14:c.default.logException(o,1,"getWechatUrlFail",o.pageId),o.goToHotelList();case 16:case"end":return r.stop()}}),t)})))()}});
},{isPage:true,isComponent:true,currentFile:'pages/hotelplanning/router/index.js'});require("pages/hotelplanning/router/index.js");