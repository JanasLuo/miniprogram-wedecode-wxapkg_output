$gwx36_XC_2=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx36_XC_2 || [];
function gz$gwx36_XC_2_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx36_XC_2_1)return __WXML_GLOBAL__.ops_cached.$gwx36_XC_2_1
__WXML_GLOBAL__.ops_cached.$gwx36_XC_2_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onBind'])
Z(z[0])
Z([3,'onLifeCycle'])
Z([3,'onListenActiveChange'])
Z([[7],[3,'config']])
Z([3,'visualcore'])
Z([[7],[3,'idBox']])
Z([[7],[3,'isFix']])
Z([[2,'||'],[[7],[3,'visualListenActive']],[[4],[[5]]]])
})(__WXML_GLOBAL__.ops_cached.$gwx36_XC_2_1);return __WXML_GLOBAL__.ops_cached.$gwx36_XC_2_1
}
__WXML_GLOBAL__.ops_set.$gwx36_XC_2=z;
__WXML_GLOBAL__.ops_init.$gwx36_XC_2=true;
var x=['./pages/visual/core/_index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx36_XC_2_1()
var cT=_mz(z,'core',['bind:bind',0,'catch:bind',1,'catch:life',1,'catch:listenActiveChange',2,'config',3,'id',4,'idBox',5,'isFix',6,'visualListenActive',7],[],e,s,gg)
_(r,cT)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx36_XC_2";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx36_XC_2();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/visual/core/_index.wxml'] = [$gwx36_XC_2, './pages/visual/core/_index.wxml'];else __wxAppCode__['pages/visual/core/_index.wxml'] = $gwx36_XC_2( './pages/visual/core/_index.wxml' );
	;__wxRoute = "pages/visual/core/_index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/visual/core/_index.js";define("pages/visual/core/_index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";function t(t){return t&&t.__esModule?t:{default:t}}function e(t,e,n){return e in t?Object.defineProperty(t,e,{value:n,enumerable:!0,configurable:!0,writable:!0}):t[e]=n,t}function n(t,e){var n={};for(var a in t)e.indexOf(a)>=0||Object.prototype.hasOwnProperty.call(t,a)&&(n[a]=t[a]);return n}var a=Object.assign||function(t){for(var e=1;e<arguments.length;e++){var n=arguments[e];for(var a in n)Object.prototype.hasOwnProperty.call(n,a)&&(t[a]=n[a])}return t},r="function"==typeof Symbol&&"symbol"==typeof Symbol.iterator?function(t){return typeof t}:function(t){return t&&"function"==typeof Symbol&&t.constructor===Symbol&&t!==Symbol.prototype?"symbol":typeof t},i=require("../scripts/jsvm/index"),o=require("../scripts/jsvm/utils/index"),c=require("../scripts/jsvm/store/index"),s=t(require("../../../scripts/utils")),u=require("../scripts/jsvm/utils/constants"),l=require("./_inline-data"),d=require("./_diff"),p=t(require("../../../scripts/cloud")),f=require("../utils/_constant"),v=getApp(),g=!v.$debug,h={},m=0,y=["created","attached","ready","moved","detached"],O=["created","attached","ready"],E=["onLoad","onShow"],C=function(t){return t&&"string"==typeof t?JSON.parse(t):t&&"object"==(void 0===t?"undefined":r(t))?t:null};v.MovieComponent({dynamicModuleData:"",properties:{idBox:{type:Object,observer:function(t){var e=this;return function(t){return function(){var e=t.apply(this,arguments);return new Promise((function(t,n){return function a(r,i){try{var o=e[r](i),c=o.value}catch(t){return void n(t)}if(!o.done)return Promise.resolve(c).then((function(t){a("next",t)}),(function(t){a("throw",t)}));t(c)}("next")}))}}(regeneratorRuntime.mark((function r(){var i,o,c,u,l,d,h,m,y,O,E,b,D,S,_,M,R,P;return regeneratorRuntime.wrap((function(r){for(;;)switch(r.prev=r.next){case 0:i=t.tangramId,o=t.visualTplId,c=t.tplVersionId,u="",l=null,d=e.data,h=d.env,m=void 0===h?{}:h,y=d.isCacheData,O=m.tangramEnv,E=void 0,i&&o&&c?E="data":o&&c&&(E="tpl"),b=g,"tpl"===E?b=!1:"data"===E&&(b=O?"prod"===O:b),b&&"data"==E&&(u="tangram_visual|"+i,l=wx.getStorageSync(u)),D=e,S=function(t,e){return{dep:{},dom:C(e.ast.wxmlAst),hash:t,jscode:C(e.ast.jsAst),json:null,style:C(e.ast.wxssAst)}},_=function(t,n,a){b?e.dynamicModuleData=S(t+"."+n,a):a&&a.versionMap&&a.versionMap[n]&&Object.keys(a.versionMap[n]).length?e.dynamicModuleData=S(t+"."+n,a.versionMap[n]):D.triggerEvent("handleNullData",{errCode:f.ERRORCODE.DYNAMIC_COMP_ERROR})},M=function(t,e){if(e)_(o,c,t),D.init();else{var r=(t.expires,t.enable,n(t,["expires","enable"]));y&&u&&l&&s.default.safeGet(l,"value")&&v.update(u,a({},l.value,{dynamicModule:r})),_(o,c,t),D.init()}},R=p.default.getCloudByEnv(b?"prod":"test"),b?(P=l&&s.default.safeGet(l,"value.dynamicModule"))?(M(P,!0),D.$page.loading&&D.$page.loading(!1)):R.collection("dynamic-module").doc(o+"."+c).get().then((function(t){t.data?(M(t.data),D.$page.loading&&D.$page.loading(!1)):D.triggerEvent("handleNullData",{errCode:f.ERRORCODE.DYNAMIC_COMP_ERROR})})).catch((function(){D.triggerEvent("handleNullData",{errCode:f.ERRORCODE.DYNAMIC_COMP_ERROR})})):R.collection("dynamic-module").doc(o).watch({onChange:function(t){t.docs[0]?(M(t.docs[0]),D.$page.loading&&D.$page.loading(!1)):D.triggerEvent("handleNullData",{errCode:f.ERRORCODE.DYNAMIC_COMP_ERROR})},onError:function(t){D.triggerEvent("handleCatch",{err:t}),D.$page.loading&&D.$page.loading(!1)}});case 16:case"end":return r.stop()}}),r,e)})))()}},context:{type:Object||String,observer:function(t,e){var n=this;!function(t){"string"==typeof t?t!==e&&(t=JSON.parse(t||"{}"),n.setProps(t)):null!=t&&n.setProps(t)}(t)}},bindDynamicMessage:{type:null},env:{type:Object},isCacheData:{type:Boolean},isFix:Boolean},data:{config:{}},methods:{onBind:function(t){var e=t.detail,n=this[u.SCOPE];if(n&&e.name){var a=n.__get__?n.__get__("this"):n,r=e.name,i=e.event,o=e.dataset,c=e.isCatch,s=a[r]||n[r],l=this.$$currentEvent;if(l&&i){if(l.timeStamp==i.timeStamp&&l.type==i.type&&l.stop)return;l.timeStamp===i.timeStamp&&l.type===i.type||(this.$$currentEvent={timeStamp:i.timeStamp,type:i.type,stop:!1,selector:i.target.dataset.selector})}if(c&&i&&(this.$$currentEvent={timeStamp:i.timeStamp,type:i.type,stop:!0,selector:i.target.dataset.selector}),s){var d=o.selector,p=this[u.V_DOM]&&this[u.V_DOM].ctxPool[d]||o.ctx;o.param=p,p&&Object.keys(p).forEach((function(t){0===t.indexOf("data")&&(o[t.slice(4).toLowerCase()]=p[t])}));try{s.value?s.value.call(a,i,o):s.call(a,i,o)}catch(t){this.triggerEvent("handleCatch",{err:t})}}}this.triggerEvent("bind",e)},setProps:function(t){try{this._props=a({},this._props,t),this.init()}catch(t){this.triggerEvent("handleCatch",{err:t})}},init:function(){var t=this;!function(t){void 0===t[u.COMP_INDEX]&&(t[u.COMP_INDEX]=m++,h[t[u.COMP_INDEX]]={})}(this);var n=this;n[u.SCOPE]&&(delete n[u.SCOPE],delete n[u.TPL],delete n[u.V_DOM]);var r=void 0,s=void 0,p=new l.VDOM,f=function(t,e){var n=void 0;return function(){for(var a=arguments.length,r=Array(a),i=0;i<a;i++)r[i]=arguments[i];return n||(n=setTimeout((function(){n=null,t.apply(void 0,r)}),e))}}((function(t){p.calc(n[u.TPL],r,n[u.WXSS]);var e=n.data&&n.data.config;if(e){var a=(0,d.diff)(p.vnodes,e,"config");Object.keys(a).length?n.setData(a,t):t&&t.call(n)}else p.vnodes&&n.setData({config:p.vnodes},t)}),0),v=function(t,e){(0,i.injectIntoScope)(r,t),f(e),n[u.V_DOM]=p};s={setData:v},function(){if(t.dynamicModuleData){var l=function(t){if(!t[u.PAGE]){var e=getCurrentPages(),n=e.length;if(n){var a=e[n-1];t[u.PAGE]=e[n-1],a.isIndex=1===n,a[u.STORE]||(a[u.STORE]=new c.Store)}}return t[u.PAGE]}(n),d=l[u.STORE],p=Object.create(d);p.register=function(t){d.register.call(d,t,n)},!function(){var o,c=getApp();n.statsMap={},e(o={require:require,$app:c,$page:l},u.STORE,p),e(o,"$comp",n),e(o,"triggerEvent",(function(t,e,a){n.triggerEvent("casterevproxy",{name:t,data:e},a),n.triggerEvent(t,e,a)})),e(o,"Component",(function(t){var e=t.data,o=t.lifetimes,c=void 0===o?t:o,u={};Object.assign(u,n._props,e);var l=a({data:u},t.methods);Object.assign(s,l),y.forEach((function(t){var e=c[t];e&&(n[t]=e.bind(s),s[t]=n[t],l[t]=n[t])})),(0,i.injectIntoScope)(r,l),O.forEach((function(t){s[t]&&s[t].call(s)}))})),e(o,"Page",(function(t){var e={data:t.data};Object.assign(s,e),Object.keys(t).forEach((function(n){var a=t[n];"function"==typeof a&&(l[n]=a.bind(s),s[n]=l[n],e[n]=l[n])})),(0,i.injectIntoScope)(r,e),s.onReady&&(l.onReady=function(){}),E.forEach((function(t){s[t]&&s[t].call(s,l.options)}))})),e(o,"setData",v),s=o,Object.assign(s,n._props,t[u.SCOPE]),t[u.SCOPE]=(0,i.getScope)(s),(r=t[u.SCOPE]).const("this",s)}(),(0,o.evalData)(t.dynamicModuleData,r,n),n[u.V_DOM]||s.setData({})}}()},onListenActiveChange:function(t){var e=v.get("visualListenActive");this.setData({visualListenActive:e})}}})}();
},{isPage:false,isComponent:true,currentFile:'pages/visual/core/_index.js'});require("pages/visual/core/_index.js");