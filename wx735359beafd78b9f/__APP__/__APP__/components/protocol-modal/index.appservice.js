$gwx_XC_2=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_2 || [];
function gz$gwx_XC_2_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_2_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_2_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_2_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'btn-wrap'])
Z([[7],[3,'enableAgreePrivacyAuthorization']])
Z([[2,'!'],[[7],[3,'enableAgreePrivacyAuthorization']]])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_2_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_2_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_2=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_2=true;
var x=['./components/protocol-modal/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_2_1()
var oFD=_n('view')
_rz(z,oFD,'class',0,e,s,gg)
var xGD=_v()
_(oFD,xGD)
if(_oz(z,1,e,s,gg)){xGD.wxVkey=1
}
var oHD=_v()
_(oFD,oHD)
if(_oz(z,2,e,s,gg)){oHD.wxVkey=1
}
xGD.wxXCkey=1
oHD.wxXCkey=1
_(r,oFD)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_2";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_2();	if (__vd_version_info__.delayedGwx) __wxAppCode__['components/protocol-modal/index.wxml'] = [$gwx_XC_2, './components/protocol-modal/index.wxml'];else __wxAppCode__['components/protocol-modal/index.wxml'] = $gwx_XC_2( './components/protocol-modal/index.wxml' );
	;__wxRoute = "components/protocol-modal/index";__wxRouteBegin = true;__wxAppCurrentFile__="components/protocol-modal/index.js";define("components/protocol-modal/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e,o=require("../../@babel/runtime/helpers/slicedToArray"),t=(e=require("../../@babel/runtime/regenerator"))&&e.__esModule?e:{default:e},r=require("../../@babel/runtime/helpers/asyncToGenerator"),a=require("./data");var n=getApp({allowDefault:!0}),i=n.tms,c=i.createRequest(),l=i.getLogManager(),s=i.getRealtimeLogManager();function u(){var e;(e=console).log.apply(e,arguments),l.log.apply(l,arguments),s.info.apply(s,arguments)}Component({properties:{},data:{enableAgreePrivacyAuthorization:n.globalData.enableAgreePrivacyAuthorization,showModal:!1,modalType:0,protocolConfig:{},curProtocolVersion:""},lifetimes:{attached:function(){var e=this;return r(t.default.mark((function o(){var r,n;return t.default.wrap((function(o){for(;;)switch(o.prev=o.next){case 0:return o.next=2,e.fetchConfig();case 2:u("~~~protocol-modal attached",r=o.sent),n=wx.getStorageSync("curProtocolVersion"),r&&n&&n===r.version||!r&&n?(e.setData({protocolConfig:r,curProtocolVersion:n,modalType:0}),e.triggerEvent("agree",!0)):(r||(r=a.defaultProtocolConfig),e.setData({protocolConfig:r,curProtocolVersion:n,modalType:1}),e.triggerEvent("agree",!1)),wx.setStorageSync("protocolConfig",r);case 7:case"end":return o.stop()}}),o)})))()}},methods:{closeModal:function(){this.setData({modalType:2})},fetchConfig:function(){return r(t.default.mark((function e(){var r,a,n,i,l,s,g;return t.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return wx.showLoading({title:"加载中..."}),e.prev=1,a=[r="/mycar/wecar/config"],e.next=6,c.post("marketing/config",{configPaths:a});case 6:return n=e.sent,i=n.resData,l=i.filter((function(e){return e.configPath===r})),s=o(l,1),g=s[0],wx.hideLoading(),e.abrupt("return",JSON.parse(g.configValue));case 13:return e.prev=13,e.t0=e.catch(1),u("FAQ fetchConfig Error:",e.t0),wx.hideLoading(),e.abrupt("return",null);case 18:case"end":return e.stop()}}),e,null,[[1,13]])})))()},agree:function(){var e=this.data.protocolConfig;this.closeModal();var o=e.version;wx.setStorageSync("curProtocolVersion",o),u("~~~protocol agree",o),this.setData({modalType:0}),this.triggerEvent("agree",!0)},disAgree:function(){this.closeModal(),this.setData({modalType:2})},clickMask:function(){this.setData({modalType:1})},navWebProtocol:function(e){var o=e.target.dataset,t=this.data.protocolConfig;console.log("~~~protocol navWebProtocol",o);var r=t.protocolList[o.index].url;console.log("~~~protocol link",r),wx.navigateTo({url:"/modules/me/pages/webviewprotocol/webviewprotocol?url=".concat(r)})},closeModalText:function(){this.setData({modalType:0})}}});
},{isPage:false,isComponent:true,currentFile:'components/protocol-modal/index.js'});require("components/protocol-modal/index.js");