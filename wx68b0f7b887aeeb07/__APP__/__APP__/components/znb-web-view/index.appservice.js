$gwx_XC_61=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_61 || [];
function gz$gwx_XC_61_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_61_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_61_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_61_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'completeSrc']])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_61_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_61_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_61=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_61=true;
var x=['./components/znb-web-view/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_61_1()
var h7Q=_v()
_(r,h7Q)
if(_oz(z,0,e,s,gg)){h7Q.wxVkey=1
}
h7Q.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_61";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_61();	if (__vd_version_info__.delayedGwx) __wxAppCode__['components/znb-web-view/index.wxml'] = [$gwx_XC_61, './components/znb-web-view/index.wxml'];else __wxAppCode__['components/znb-web-view/index.wxml'] = $gwx_XC_61( './components/znb-web-view/index.wxml' );
	;__wxRoute = "components/znb-web-view/index";__wxRouteBegin = true;__wxAppCurrentFile__="components/znb-web-view/index.js";define("components/znb-web-view/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("dQ1M",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{"5jcX":function(e,t,i){i.r(t),i.d(t,"cleanTicketCache",function(){return o}),i.d(t,"getWebviewLoginTicket",function(){return l});var r=i("US/N"),a=i("QxN7"),n=i("50K0");function c(e){return Object(r.default)({method:"GET",origin:"uic",path:"/passport/api/get-webview-ticket",withCredentials:!0,data:e})}function s(e,t){return void 0===t&&(t={}),c(e).then(function(e){a.cache.set(a.CACHE_LOGIN_TICKET_INFO,e,{expire:1e3*(e.ttl>1?e.ttl-1:e.ttl)})}).catch(function(){}),t}function o(){a.cache.set(a.CACHE_LOGIN_TICKET_INFO,null),n.a.clearMiniappPrefetchData("webviewTicket")}function l(e){var t=a.cache.get(a.CACHE_LOGIN_TICKET_INFO);return new Promise(function(i){if(!(null==t?void 0:t.ticket))return new Promise(function(e,t){n.a.getMiniappPrefetchRawData("webviewTicket").then(function(i){(null==i?void 0:i.fetchedData)?e(i.fetchedData):t()})}).then(i).catch(function(){return c(e).then(i)});i(t)}).then(function(t){return s(e,t)},function(){return s(e)})}a.cache.init(a.CACHE_LOGIN_TICKET_INFO)},dQ1M:function(e,t,i){i.r(t);var r=i("rqVN"),a=i("2wjL"),n=i("IIov"),c=i.n(n),s=i("dWkE"),o=i("+fxQ"),l=i("7sy2"),h=i("5jcX"),u=getApp();Object(r.b)({properties:{src:{type:String,observer:"updateSrc"}},data:{completeSrc:""},attached(){},methods:{updateSrc(){var e=this.data.src;null==this.version?this.version=0:this.version+=1;var{version:t}=this;e?u.checkSession().then(()=>{this.fillSrc(e,t)}).catch(()=>{this.on("app:token:success",()=>{this.fillSrc(e,t)})}):this.fillSrc(e,t)},fillSrc(e,t){if(t===this.version)if(e){var i=u.getKdtId(),r=u.getVersion(),n=u.getAccessToken(),s=u.getSessionId();Promise.all([this.processDomain(e),Object(h.getWebviewLoginTicket)()]).then(t=>{var[o,h]=t,d=Object(l.f)(o),{ticket:g,isGray:f}=h,p=a.a.getAll(o),v={login_ticket:g,weappType:"share",weappVersion:r,mpVersion:r,bizEnv:"wsc",accessToken:n,kdt_id:p.kdtId||p.kdt_id||i,isWeapp:1};f&&g||(v.sid=s);var{logger:m}=u,_="bbs.youzan.com"===new c.a(e).hostname,b="{}";if(m&&!_){var k=m.getLogParams(),w=k.context;d&&(w.from_params=d,v.from_params=d),b=JSON.stringify({user:k.user,context:w}),v.logger=b}e=a.a.add(o,v,!0),this.setData({completeSrc:e})})}else this.setData({completeSrc:e})},processDomain:e=>Object(o.c)(e).catch(()=>Object(s.b)(e)),onLoad(e){this.triggerEvent("load",e.detail)},onError(e){this.triggerEvent("error",e.detail)},onPostMessage(e){var t=getCurrentPages(),i=t[t.length-1];i.__resolveMessage&&i.__resolveMessage.call(i,e.detail.data||[]),this.triggerEvent("message",e.detail),(Array.isArray(e.detail.data)?e.detail.data:[]).filter(e=>e&&"authorize:state-change"===e.type).length&&u.syncAuthState()}}})}}));
},{isPage:false,isComponent:true,currentFile:'components/znb-web-view/index.js'});require("components/znb-web-view/index.js");