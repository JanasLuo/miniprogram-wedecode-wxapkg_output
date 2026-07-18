/*v0.5vv_20211229_syb_scopedata*/global.__wcc_version__='v0.5vv_20211229_syb_scopedata';global.__wcc_version_info__={"customComponents":true,"fixZeroRpx":true,"propValueDeepCopy":false};
var $gwxc
var $gaic={}
$gwx30=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
if(typeof global==='undefined'){if (typeof __GWX_GLOBAL__==='undefined')global={};else global=__GWX_GLOBAL__;}if(typeof __WXML_GLOBAL__ === 'undefined') {__WXML_GLOBAL__={};
}__WXML_GLOBAL__.modules = __WXML_GLOBAL__.modules || {};
if (typeof $gwx === 'function') $gwx('init', global);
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
var z=__WXML_GLOBAL__.ops_set.$gwx30 || [];
__WXML_GLOBAL__.ops_set.$gwx30=z;
__WXML_GLOBAL__.ops_init.$gwx30=true;
var nv_require=function(){var nnm={};var nom={};return function(n){if(n[0]==='p'&&n[1]==='_'&&f_[n.slice(2)])return f_[n.slice(2)];return function(){if(!nnm[n]) return undefined;try{if(!nom[n])nom[n]=nnm[n]();return nom[n];}catch(e){e.message=e.message.replace(/nv_/g,'');var tmp = e.stack.substring(0,e.stack.lastIndexOf(n));e.stack = tmp.substring(0,tmp.lastIndexOf('\n'));e.stack = e.stack.replace(/\snv_/g,' ');e.stack = $gstack(e.stack);e.stack += '\n    at ' + n.substring(2);console.error(e);}
}}}()
var x=[];if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx30";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||true)$gwx30();;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/market/midpage/unlimitQRCode.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../../@babel/runtime/helpers/Arrayincludes"),require("../../../@babel/runtime/helpers/Arrayincludes"),require("../../../@babel/runtime/helpers/Arrayincludes"),require("../../../@babel/runtime/helpers/Arrayincludes"),Object.defineProperty(exports,"__esModule",{value:!0}),exports.unlimitQRCode=void 0,require("../../../@babel/runtime/helpers/Arrayincludes");var e=require("../../../cwx/cwx.js"),r=require("./../common/utils");exports.unlimitQRCode={data:{},onLoad:function(e){var r=e.scene?decodeURIComponent(e.scene):"";this.ubtDevTrace("mkt_Bcode_midpage",{scene:r}),r&&this.getSceneConfig(r)},getSceneConfig:function(r){wx.j("3VJ");var t,i=this,a=new Date;t={appid:e.cwx.appId,scene:r,path:this.route,exInfo:null},this.ubtDevTrace("mkt_Bcode_midpage",{action:"getSceneConfig",request:t,requestTime:a}),e.cwx.request({url:"/restapi/soa2/12673/exchangeAppPath",method:"POST",data:t,success:function(e){wx.j("j85"),e&&e.data&&e.data.ResponseStatus&&"Success"==e.data.ResponseStatus.Ack?0==Number(e.data.errcode)?i.goTargetUrl(e.data.fullpath):(i.ubtDevTrace("mkt_Bcode_midpage",{action:"getSceneConfig success",timeDuration:new Date-a+"ms",errcode:e.data.errcode,errmsg:e.data.errmsg}),i.goHome()):(i.ubtDevTrace("mkt_Bcode_midpage",{action:"getSceneConfig ResponseStatus not success",timeDuration:new Date-a+"ms",response:JSON.stringify(e||"")}),i.goHome())},fail:function(e){wx.j("5Yn"),i.ubtDevTrace("mkt_Bcode_midpage",{action:"getSceneConfig fail",timeDuration:new Date-a+"ms",response:"错误信息："+e}),i.goHome()}})},goTargetUrl:function(t){wx.j("bUJ");var i=this;if(-1!==t.indexOf("pages/home/homepage"))e.cwx.reLaunch({url:"/"+t.trim()});else if(t.includes("pages/you/destination/destination")||t.includes("pages/you/lvpaiHome/lvpaiHome")||t.includes("pages/schedule/index/index")||t.includes("pages/myctrip/index/index")){var a=decodeURIComponent(t);e.cwx.mkt.setUnion({allianceid:(0,r.midpageGetUrlQuery)(a,"allianceid")||"",sid:(0,r.midpageGetUrlQuery)(a,"sid")||"",ouid:(0,r.midpageGetUrlQuery)(a,"ouid")||"",sourceid:(0,r.midpageGetUrlQuery)(a,"sourceid")||""}),e.cwx.switchTab({url:"/"+t.trim()})}else t?e.cwx.redirectTo({url:"/"+t.trim(),fail:function(r){wx.j("ZkS"),e.cwx.reLaunch({url:"/"+t.trim(),fail:function(e){wx.j("npW"),i.ubtDevTrace("mkt_Bcode_midpage",{action:"goTargetUrl error",targetUrl:t,errmsg:"错误信息："+(e.errMsg||e)}),i.goHome()}})}}):i.goHome()},goHome:function(){wx.j("Ll1"),e.cwx.switchTab({url:"/pages/home/homepage"})}};
},{isPage:false,isComponent:false,currentFile:'pages/market/midpage/unlimitQRCode.js'});