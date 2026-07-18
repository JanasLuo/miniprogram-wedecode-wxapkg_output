$gwx78_XC_106=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx78_XC_106 || [];
function gz$gwx78_XC_106_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx78_XC_106_1)return __WXML_GLOBAL__.ops_cached.$gwx78_XC_106_1
__WXML_GLOBAL__.ops_cached.$gwx78_XC_106_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx78_XC_106_1);return __WXML_GLOBAL__.ops_cached.$gwx78_XC_106_1
}
__WXML_GLOBAL__.ops_set.$gwx78_XC_106=z;
__WXML_GLOBAL__.ops_init.$gwx78_XC_106=true;
var x=['./ticket/pages/login-middle-page/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx78_XC_106_1()
var bQEB=_n('login-card')
_(r,bQEB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx78_XC_106";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx78_XC_106();	if (__vd_version_info__.delayedGwx) __wxAppCode__['ticket/pages/login-middle-page/index.wxml'] = [$gwx78_XC_106, './ticket/pages/login-middle-page/index.wxml'];else __wxAppCode__['ticket/pages/login-middle-page/index.wxml'] = $gwx78_XC_106( './ticket/pages/login-middle-page/index.wxml' );
	;__wxRoute = "ticket/pages/login-middle-page/index";__wxRouteBegin = true;__wxAppCurrentFile__="ticket/pages/login-middle-page/index.js";define("ticket/pages/login-middle-page/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e,t,a,n,i,o=d(require("../../common/WXAPI")),r=d(require("../../controller/index")),u=require("../../common/utils/resovleUrl");function d(e){return e&&e.__esModule?e:{default:e}}function l(){return(l=Object.assign||function(e){for(var t=1;t<arguments.length;t++){var a=arguments[t];for(var n in a)Object.prototype.hasOwnProperty.call(a,n)&&(e[n]=a[n])}return e}).apply(this,arguments)}var s=r.default.getInstance(),c=null===(e=global)||void 0===e||null===(t=e.TripLibs)||void 0===t?void 0:t.qs;(null===(a=global)||void 0===a||null===(n=a.TripLibs)||void 0===n||null===(i=n.owl)||void 0===i?void 0:i.page)({data:{loadedNum:0,showedNum:0},onLoad:function(e){o.default.showLoading({title:"加载中"}),this.setData({loadedNum:this.data.loadedNum+1}),this.init(e)},onShow:function(){if("weChat_mt"===s.get("source")){this.data.showedNum=this.data.showedNum+1,this.setData({showedNum:this.data.showedNum});var e=s.get("$user")||{};this.data.showedNum===this.data.loadedNum||e.token||o.default.navigateBack()}},init:function(e){void 0===e&&(e={});var t=decodeURIComponent(e.paramObj),a=c.parse(t);this.login(a)},login:function(e){var t=(0,u.resovleUrl)(e.callbackUrl),a=t.pureUrl,n=t.pageQuery;if(a){var i=encodeURIComponent(a+"?"+c.stringify(n));i="/pages/webview/index?url="+i+"&hideShareMenu=true",s.ensureLogin({url:""+encodeURIComponent(i),loginType:"api",isThen:!0,redirect:!0}).then((function(e){var t=l({token:e.token,uuid:e.uuid,userId:e.userId,client:"weapp"},n),i=encodeURIComponent(a+"?"+c.stringify(t));o.default.redirectTo("/pages/webview/index?url="+i+"&hideShareMenu=true")}),(function(){o.default.navigateBack()})).catch((function(){o.default.navigateBack()}))}else o.default.navigateBack()}});
},{isPage:true,isComponent:true,currentFile:'ticket/pages/login-middle-page/index.js'});require("ticket/pages/login-middle-page/index.js");