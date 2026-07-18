$gwx46_XC_3=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx46_XC_3 || [];
function gz$gwx46_XC_3_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx46_XC_3_1)return __WXML_GLOBAL__.ops_cached.$gwx46_XC_3_1
__WXML_GLOBAL__.ops_cached.$gwx46_XC_3_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx46_XC_3_1);return __WXML_GLOBAL__.ops_cached.$gwx46_XC_3_1
}
__WXML_GLOBAL__.ops_set.$gwx46_XC_3=z;
__WXML_GLOBAL__.ops_init.$gwx46_XC_3=true;
var x=['./pages/ugc/lvpai/webview/webview.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx46_XC_3_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx46_XC_3";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx46_XC_3();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/ugc/lvpai/webview/webview.wxml'] = [$gwx46_XC_3, './pages/ugc/lvpai/webview/webview.wxml'];else __wxAppCode__['pages/ugc/lvpai/webview/webview.wxml'] = $gwx46_XC_3( './pages/ugc/lvpai/webview/webview.wxml' );
	;__wxRoute = "pages/ugc/lvpai/webview/webview";__wxRouteBegin = true;__wxAppCurrentFile__="pages/ugc/lvpai/webview/webview.js";define("pages/ugc/lvpai/webview/webview.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../@babel/runtime/helpers/interopRequireDefault").default,a=require("../../../../@babel/runtime/helpers/createClass"),t=require("../../../../@babel/runtime/helpers/classCallCheck"),s=require("../../../../@babel/runtime/helpers/assertThisInitialized"),o=require("../../../../@babel/runtime/helpers/inherits"),i=require("../../../../@babel/runtime/helpers/createSuper"),r=e(require("../../common/common.js")),n=require("../../../../cwx/cwx.js");(new(function(e){o(c,e);var h=i(c);function c(e){var a;return t(this,c),a=h.call(this,e),wx.j("Lup"),Object.assign(s(a),{jumpData:null,doRefreshWhileBack:!1,loadedUrl:"",doShowFirstTime:!0,pageId:"10650051973",data:{needLogin:!1,canWebView:n.cwx.canIUse("web-view"),pageName:"cwebview",url:"",wsg:"",envIsMini:!0,isNavigate:!0,loginErrorUrl:"",needWriteCrossTicket:!0},onLoad:function(e){var a=e.data||e;if(e.data){if("string"==typeof a)try{a=JSON.parse(a)}catch(e){try{a=JSON.parse(decodeURIComponent(a))}catch(e){this.showUrlError()}}}else e.scene?(a={url:(a=decodeURIComponent(e.scene)).split("url=")[1]},console.log("data",a)):"pages/you/lvpai/webview/webview"===__wxConfig.pages[0]&&(a=r.default.webviewHomeConfig());console.log("data",a),this.jumpData=a||e,a&&void 0!==a.doRefreshWhileBack&&(this.doRefreshWhileBack=a.doRefreshWhileBack);var t=a.url||e.url||"";if(this.observerKey=a.observerKey||e.observerKey||"",t.length<=0)this.showUrlError();else{t=decodeURIComponent(t),this.isWhiteDomain(t||"",179576),this.sendWebViewPv(a),this._syncDataFromOptions(a,t),this._handlerLoading(a),this._handlerShare(a,e);var s=!(!a.needLogin||a.noForceLogin)&&{};s&&((a.IsAuthentication||e.IsAuthentication)&&(s.IsAuthentication=a.IsAuthentication||e.IsAuthentication),(a.showDirectLoginBtn||e.showDirectLoginBtn)&&(s.showDirectLoginBtn=a.showDirectLoginBtn||e.showDirectLoginBtn));var o=this;n.cwx.syncLogin.load({url:t,isLogin:s,loginErrorUrl:o.data.loginErrorUrl,needWriteCrossTicket:o.data.needWriteCrossTicket,success:function(e){wx.j("rqU"),o.webLoadUrl(e,!0)},fail:function(e){wx.j("izC"),o.data.isNavigate?n.cwx.navigateBack():o.setData({wsg:a.wsg,url:e})}})}},_handlerShare:function(e,a){wx.j("Jwq");var t=e.hideShareMenu||a.hideShareMenu,s=decodeURIComponent(e.url||e.loginErrorUrl||""),o=r.default.getQueryString(s,"isHideShare")||"";(t||"yes"===o)&&wx.hideShareMenu(),e.shareData&&(this.shareData=Object.assign(this.shareData,e.shareData))},webPostMessage:function(e){var a=this;wx.j("eaE"),console.log("webPostMessage:",e.detail.data);for(var t=e.detail.data,s=t.length,o=function(){var e=t[i];if(e&&e.type&&"onshare"===e.type.toLowerCase()&&(a.shareData=e.shareData),e&&e.type&&"tag"===e.type.toLowerCase()){var s=getCurrentPages(),o=s[s.length-2],r=e.tag,n=o.data.newtagData,h=o.data.newtagDataChecked,c=o.data.tags,l=o.data.chooseTags,g=o.data.tagsChecked,d=!1,p=!1,u=!1;if(console.log("tag",r),console.log("prevPageTags",c),c.forEach((function(e,a){wx.j("qd0"),e.topicName==r.topicName&&(console.log("prevPageChooseTags",l),l.forEach((function(e,a){wx.j("i0f"),e.topicName==r.topicName&&(u=!0,p=!0)})),console.log("chooseFlag",u),u||(g[a]=1,l.push(r),p=!0,console.log("prevPageTagsChecked",g),console.log("prevPageChooseTags",l),o.setData({tagsChecked:g,chooseTags:l})))})),console.log("oldFlag",p),!p&&(n.forEach((function(e,a){wx.j("eLB"),e.topicName==r.topicName&&(1!=h[a]&&(h[a]=1,l.push(r)),d=!0,o.setData({newtagDataChecked:h,chooseTags:l}))})),!d)){n.push(r),l.push(r);h.push(1),console.log("1",n,l,h),o.setData({newtagData:n,newtagDataItem:r,chooseTags:l,newtagDataChecked:h})}}if(e&&e.type&&"poi"===e.type.toLowerCase()){var w=getCurrentPages(),v=w[w.length-2],f=e.poi,m=[];m.push({poiType:f.poiType,poiId:f.poiId,districtId:f.districtId}),v.setData({poiData:m,poiName:f.poiName,pois:f})}},i=0;i<s;i++)o();try{this.observerKey&&n.cwx.Observer.noti(this.observerKey,{type:"message",options:e})}catch(e){}},onShareAppMessage:function(e){return this.shareData.title||(this.shareData.title="分享旅行 发现世界"),this.shareData.path||(this.shareData.path="pages/lvpai/lvpaiHome/lvpaiHome"),this.shareData}}),a}return a(c)}(e(require("../../../../cwx/component/cwebview/CWebviewBaseClass")).default))).register();
},{isPage:true,isComponent:true,currentFile:'pages/ugc/lvpai/webview/webview.js'});require("pages/ugc/lvpai/webview/webview.js");