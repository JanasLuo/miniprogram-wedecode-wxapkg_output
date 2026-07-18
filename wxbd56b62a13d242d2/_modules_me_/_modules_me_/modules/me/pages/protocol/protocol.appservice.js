$gwx8_XC_49=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx8_XC_49 || [];
function gz$gwx8_XC_49_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx8_XC_49_1)return __WXML_GLOBAL__.ops_cached.$gwx8_XC_49_1
__WXML_GLOBAL__.ops_cached.$gwx8_XC_49_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'>'],[[6],[[7],[3,'protocolList']],[3,'length']],[1,0]])
})(__WXML_GLOBAL__.ops_cached.$gwx8_XC_49_1);return __WXML_GLOBAL__.ops_cached.$gwx8_XC_49_1
}
__WXML_GLOBAL__.ops_set.$gwx8_XC_49=z;
__WXML_GLOBAL__.ops_init.$gwx8_XC_49=true;
var x=['./modules/me/pages/protocol/protocol.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx8_XC_49_1()
var hON=_v()
_(r,hON)
if(_oz(z,0,e,s,gg)){hON.wxVkey=1
}
hON.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx8_XC_49";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx8_XC_49();	if (__vd_version_info__.delayedGwx) __wxAppCode__['modules/me/pages/protocol/protocol.wxml'] = [$gwx8_XC_49, './modules/me/pages/protocol/protocol.wxml'];else __wxAppCode__['modules/me/pages/protocol/protocol.wxml'] = $gwx8_XC_49( './modules/me/pages/protocol/protocol.wxml' );
	;__wxRoute = "modules/me/pages/protocol/protocol";__wxRouteBegin = true;__wxAppCurrentFile__="modules/me/pages/protocol/protocol.js";define("modules/me/pages/protocol/protocol.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e,t=require("../../../../@babel/runtime/helpers/slicedToArray"),o=(e=require("../../../../@babel/runtime/regenerator"))&&e.__esModule?e:{default:e},r=require("../../../../@babel/runtime/helpers/asyncToGenerator");var n,a=getApp({allowDefault:!0}).tms,c={getUserId:(n=r(o.default.mark((function e(){var t,r;return o.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,a.getLoginInfo();case 2:return t=e.sent,r=t.userId,e.abrupt("return",r);case 5:case"end":return e.stop()}}),e)}))),function(){return n.apply(this,arguments)})},i=a.createRequest(),s=a.getRealtimeLogManager();Page({data:{protocolList:[]},onLoad:function(e){var t=this;return r(o.default.mark((function e(){var r,n;return o.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(!(r=wx.getStorageSync("protocolConfig"))||!r.protocolList){e.next=6;break}console.log("~~~protocol onLoad protocolConfig",r),t.setData({protocolList:r.protocolList}),e.next=11;break;case 6:return e.next=8,t.fetchConfig();case 8:n=e.sent,console.log("~~~protocol onLoad fetchConfig",n),n&&n.protocolList&&t.setData({protocolList:n.protocolList});case 11:case"end":return e.stop()}}),e)})))()},fetchConfig:function(){return r(o.default.mark((function e(){var r,n,a,u,l,f,p,g;return o.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return wx.showLoading({title:"加载中..."}),e.prev=1,e.next=4,c.getUserId();case 4:return r=e.sent,a=[n="/mycar/wecar/config"],e.next=9,i.post("marketing/config",{userId:r,configPaths:a});case 9:return u=e.sent,l=u.resData,f=l.filter((function(e){return e.configPath===n})),p=t(f,1),g=p[0],wx.hideLoading(),e.abrupt("return",JSON.parse(g.configValue));case 16:return e.prev=16,e.t0=e.catch(1),s.error("FAQ fetchConfig Error:",e.t0),wx.hideLoading(),e.abrupt("return",null);case 21:case"end":return e.stop()}}),e,null,[[1,16]])})))()},navWebProtocol:function(e){var t=e.target.dataset;console.log("~~~protocol navWebProtocol",t);var o=this.data.protocolList[t.index].url;console.log("~~~protocol link",o),wx.navigateTo({url:"../webviewprotocol/webviewprotocol?url=".concat(o)})},onReady:function(){},onShow:function(){},onHide:function(){},onUnload:function(){},tmsAutoReport:!0,tmsReportEvents:[{name:"navWebProtocol",type:"bind:tap"}]});
},{isPage:true,isComponent:true,currentFile:'modules/me/pages/protocol/protocol.js'});require("modules/me/pages/protocol/protocol.js");