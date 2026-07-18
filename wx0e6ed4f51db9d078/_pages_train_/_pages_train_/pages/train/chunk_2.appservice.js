$gwx45_XC_12=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx45_XC_12 || [];
function gz$gwx45_XC_12_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx45_XC_12_1)return __WXML_GLOBAL__.ops_cached.$gwx45_XC_12_1
__WXML_GLOBAL__.ops_cached.$gwx45_XC_12_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx45_XC_12_1);return __WXML_GLOBAL__.ops_cached.$gwx45_XC_12_1
}
__WXML_GLOBAL__.ops_set.$gwx45_XC_12=z;
__WXML_GLOBAL__.ops_init.$gwx45_XC_12=true;
var x=['./pages/train/authorise/web/web.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx45_XC_12_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx45_XC_12";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx45_XC_12();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/train/authorise/web/web.wxml'] = [$gwx45_XC_12, './pages/train/authorise/web/web.wxml'];else __wxAppCode__['pages/train/authorise/web/web.wxml'] = $gwx45_XC_12( './pages/train/authorise/web/web.wxml' );
	;__wxRoute = "pages/train/authorise/web/web";__wxRouteBegin = true;__wxAppCurrentFile__="pages/train/authorise/web/web.js";define("pages/train/authorise/web/web.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../@babel/runtime/helpers/interopRequireWildcard").default,r=require("../../../../@babel/runtime/helpers/interopRequireDefault").default,t=require("../../../../@babel/runtime/helpers/defineProperty"),a=require("../../../../@babel/runtime/helpers/slicedToArray");require("../../../../@babel/runtime/helpers/Arrayincludes");var n=require("../../../../@babel/runtime/helpers/createClass"),i=require("../../../../@babel/runtime/helpers/classCallCheck"),o=require("../../../../@babel/runtime/helpers/assertThisInitialized"),s=require("../../../../@babel/runtime/helpers/inherits"),l=require("../../../../@babel/runtime/helpers/createSuper"),u=r(require("../../../../cwx/component/cwebview/CWebviewBaseClass")),d=e(require("../../../../cwx/cwx")),h=r(require("../../common/util")),c=require("../../common/trainConfig"),f=require("../../common/common"),v=require("../../common/account12306"),g=require("../../common/store");(new(function(e){s(u,e);var r=l(u);function u(){var e;i(this,u),e=r.call(this),wx.j("0U1");var n=e.onShow;return Object.assign(o(e),{pageId:"10650024797",onLoad:function(e){var r=this,t=e.data||{};if("string"==typeof t)try{t=JSON.parse(t)}catch(e){}try{Object.assign(this.data,t)}catch(e){}var n=t.needLogin||e.needLogin;this.needLogin=n;var i=t.url||e.url,o=t,s=o.bgColor,l=void 0===s?"#0086F6":s,u=o.ftColor,c=void 0===u?"#ffffff":u,v=o.title,g=void 0===v?"":v,w=function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"";wx.j("9Vn");for(var r={},t=e.replace(/^(\?|#)/,"").split(/&amp;|&/),a=0;a<t.length;a++)if(t[a]){var n=t[a].indexOf("=");-1===n&&(n=t[a].length);var i=t[a].substring(0,n),o=t[a].substring(n+1);r.hasOwnProperty(i)?(Array.isArray(r[i])||(r[i]=[r[i]]),r[i].push(decodeURIComponent(o))):r[i]=decodeURIComponent(o)}return r}((i=decodeURIComponent(i)).split("?")[1]||"");if(c=w.ftColor||c,l=w.bgColor||l,g=w.title||g,l=-1!==l.indexOf("#")?l:"#"+l,c=-1!==c.indexOf("#")?c:"#"+c,(t.hideShare||e.hideShare)&&wx.hideShareMenu(),g&&wx.setNavigationBarTitle({title:g}),wx.setNavigationBarColor({frontColor:c,backgroundColor:l}),i.includes("tmpdata"))this.trainSetUrl(i);else{var p=[],b=[];this.toUrlDatas=p;var m=h.default.getOpenId();p.push("openid"),b.push(m),p.push("unionid"),b.push(m);var x=h.default.getDeferred();p.push("userInfo"),b.push(x.promise),function(){wx.j("qJ4");var e=h.default.getDeferred();return d.default.getUserInfo({success:function(r){wx.j("T5t");var t=r.userInfo;e.resolve(t)},fail:function(r){wx.j("u3G"),e.reject(r)}}),e.promise}().then((function(e){wx.j("qJL"),x.resolve(e)}),(function(){wx.j("QUa"),x.resolve()}));var j=p.length,U=(wx.j("Bpu"),(0,f.getUserBindedPhoneNumber)().then((function(e){if(wx.j("tjK"),e)return["mobile",e]}))).then((function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:[],r=a(e,2),t=r[0],n=r[1];return wx.j("1mQ"),p[j]=t,n})).catch((function(){return wx.j("48W"),""}));p.push("PLACEHOLDER"),b.push(U),Promise.all(b).then((function(e){return wx.j("Stv"),r.getUrlWithInfo(e,i)})).then((function(e){wx.j("OPk"),r.trainSetUrl(e)})).catch((function(e){wx.j("Ua6"),r.trainSetUrl(i),console.error("TRN web: might set url failed"),console.error(e)}))}},onShow:function(){var e,r,t=this;d._.isFunction(n)&&n(),this.urlToBeReload?(this.reloadUrl(this.urlToBeReload),this.urlToBeReload=""):c.shared.authWebData?this.reloadUrl(c.shared.authWebData.url):null!==c.shared&&void 0!==c.shared&&null!==(e=c.shared.webviewData)&&void 0!==e&&e.needReload&&null!==c.shared&&void 0!==c.shared&&null!==(r=c.shared.webviewData)&&void 0!==r&&r.reloadUrl&&(this.setData({url:""}),setTimeout((function(){var e;wx.j("fXR"),t.setData({url:t.urlRewrite(null===c.shared||void 0===c.shared||null===(e=c.shared.webviewData)||void 0===e?void 0:e.reloadUrl)}),c.shared.webviewData=null}),400)),delete c.shared.authWebData},webPostMessage:function(e){var r=this;if(wx.j("E4h"),console.log("TRN data:"+e),e.detail.data){var t=a(e.detail.data,1)[0],n=t.from,i=void 0===n?"":n,o=t.userName,s=void 0===o?"":o,l=t.displayName,u=void 0===l?"":l,d=t.loginPW,h=void 0===d?"":d,c=t.passengerList,f=t.cancelRobToZhongZhuanData,w=void 0===f?{}:f;if(w.trainInfo&&setTimeout((function(){wx.j("sEV"),r.navigateTo({url:"/pages/train/zhongzhuan/zhongzhuan",data:w})}),500),s&&"orderbreak"===i){(0,v.onLogin12306Success)({userName:s,displayName:u,loginPW:h});var p={name:s,displayName:u,passengerList12306:c||[]};g.TrainBookStore.setAttr("bind12306",p)}}},reloadUrl:function(e){var r=this;wx.j("rKT"),this.setData({url:""},(function(){wx.j("1kC");var t=d.default.user.auth;!t||t.length<=0?(e=r.getLoginTokenUrl("",e),r.webLoadUrl(e)):r.webGetTokenByAuth(e,t)}))},getUrlWithInfo:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:[],r=arguments.length>1?arguments[1]:void 0;return wx.j("Sww"),e=this.toUrlDatas.map((function(r,a){wx.j("JrB");var n=e[a];if(n)return t({},r,"string"==typeof n?n:JSON.stringify(e[a]))})).filter((function(e){return!!e})).reduce((function(e,r){return wx.j("NJ8"),Object.assign(e,r)}),{}),r=h.default.addSearch(r,"tmpdata",encodeURIComponent(JSON.stringify(e))),console.log(r),r},trainSetUrl:function(e){wx.j("g6S");var r=d.default.user.auth;this.needLogin?this.webGetToken(e):!r||r.length<=0?(e=this.getLoginTokenUrl("",e),this.setData({url:e}),console.error("webview load url is",this.data.url)):this.webGetTokenByAuth(e,r)},onShareAppMessage:function(e){return this.shareData}}),e}return n(u)}(u.default))).register();
},{isPage:true,isComponent:true,currentFile:'pages/train/authorise/web/web.js'});require("pages/train/authorise/web/web.js");