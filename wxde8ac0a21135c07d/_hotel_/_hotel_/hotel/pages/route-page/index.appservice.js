$gwx35_XC_217=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx35_XC_217 || [];
function gz$gwx35_XC_217_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx35_XC_217_1)return __WXML_GLOBAL__.ops_cached.$gwx35_XC_217_1
__WXML_GLOBAL__.ops_cached.$gwx35_XC_217_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx35_XC_217_1);return __WXML_GLOBAL__.ops_cached.$gwx35_XC_217_1
}
__WXML_GLOBAL__.ops_set.$gwx35_XC_217=z;
__WXML_GLOBAL__.ops_init.$gwx35_XC_217=true;
var x=['./hotel/pages/route-page/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx35_XC_217_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx35_XC_217";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx35_XC_217();	if (__vd_version_info__.delayedGwx) __wxAppCode__['hotel/pages/route-page/index.wxml'] = [$gwx35_XC_217, './hotel/pages/route-page/index.wxml'];else __wxAppCode__['hotel/pages/route-page/index.wxml'] = $gwx35_XC_217( './hotel/pages/route-page/index.wxml' );
	;__wxRoute = "hotel/pages/route-page/index";__wxRouteBegin = true;__wxAppCurrentFile__="hotel/pages/route-page/index.js";define("hotel/pages/route-page/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../../@babel/runtime/helpers/Arrayincludes");var e=require("../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("hotel",{privacyMode:!0}),t=require("../../../npm/@mtfe/archer/dist/es6/index.js").page,r=require("../../npm/@nibfe/hotel-mini-programs-nifty/dist/nifty.esm-bundler.js"),n=require("../../npm/@nibfe/hotel-mini-programs-sdk/dist/sdk.esm-bundler.js"),o=require("../../npm/@nibfe/hotel-mini-programs-shared/dist/shared.esm-bundler.js");function a(){return(a=Object.assign||function(e){for(var t=1;t<arguments.length;t++){var r=arguments[t];for(var n in r)Object.prototype.hasOwnProperty.call(r,n)&&(e[n]=r[n])}return e}).apply(this,arguments)}(0,n.monitorPage)({onLoad:function(t){var a=this;this.options=(0,o.parseOptionsQPure)(t),this.reportData={triggerRequest:"false",request:"false",triggerJump:"false",jump:"false",requestDelay:0},console.log("options",t),e.showLoading({title:"加载中"});var i={mtlm:this.mtlmRouter},u=Object.keys(this.options).find((function(e){return Boolean(i[e])}))||"unknown";(i[u]||function(){return Promise.reject()})(this.options).then((function(){a.reportData.jump="true"})).catch((function(){r.Nifty.Core.navigate.redirectTo("/pages/home/index")})).finally((function(){var e=a.reportData;n.monitor.report({tagOptions:{channel:u,triggerRequest:e.triggerRequest,request:e.request,triggerJump:e.triggerJump,jump:e.jump},metricOptions:{key:"HotelRoutePageReport",val:e.requestDelay}})}))},mtlmRouter:function(t){var n=this,o=r.Nifty.Core;return o.location.getLocationAuth().then((function(i){return console.log("auth",i),Promise.allSettled([o.login.login(),i?o.location.getLatLngLocation():o.location.getGeoByIp()]).then((function(i){console.log("allsettled",i);var u="fulfilled"===i[0].status&&i[0].value,s="fulfilled"===i[1].status&&i[1].value,l=a({},t);["routeGroupinf","routeSourceType"].forEach((function(e){return delete l[e]}));var p={strategyGroupId:t.routeGroupinf||"",routeSourceType:t.routeSourceType||"",targetPageEnv:1,originalParam:l};s&&s.lat&&s.lng&&(p.myPos=s.lat+","+s.lng),u&&(p.userId=u.userId||"",p.uuid=u.uuid||"",p.wxCommonParam={sceneId:e.getEnterOptionsSync&&e.getEnterOptionsSync().scene||"",appId:"wxde8ac0a21135c07d",openId:u.openId||"",unionId:u.unionId||""}),n.reportData.triggerRequest="true";var g=Date.now();return o.httpClient.post({url:o.config.getConfig().api.domain+"/landing/page/route",data:p}).then((function(e){return n.reportData.request="true",n.reportData.requestDelay=Date.now()-g,e.data&&e.data.data&&[1,3].includes(e.data.data.targetPageType)?(n.reportData.triggerJump="true",r.Nifty.Core.navigate.redirectTo(e.data.data.jumpUrl,{},!0)):Promise.reject(e)}))}))}))}},t);
},{isPage:true,isComponent:true,currentFile:'hotel/pages/route-page/index.js'});require("hotel/pages/route-page/index.js");