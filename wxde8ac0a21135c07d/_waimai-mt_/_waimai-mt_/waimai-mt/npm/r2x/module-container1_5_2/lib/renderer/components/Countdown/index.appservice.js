$gwx65_XC_43=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx65_XC_43 || [];
function gz$gwx65_XC_43_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx65_XC_43_1)return __WXML_GLOBAL__.ops_cached.$gwx65_XC_43_1
__WXML_GLOBAL__.ops_cached.$gwx65_XC_43_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx65_XC_43_1);return __WXML_GLOBAL__.ops_cached.$gwx65_XC_43_1
}
__WXML_GLOBAL__.ops_set.$gwx65_XC_43=z;
__WXML_GLOBAL__.ops_init.$gwx65_XC_43=true;
var x=['./waimai-mt/npm/r2x/module-container1_5_2/lib/renderer/components/Countdown/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx65_XC_43_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx65_XC_43";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx65_XC_43();	if (__vd_version_info__.delayedGwx) __wxAppCode__['waimai-mt/npm/r2x/module-container1_5_2/lib/renderer/components/Countdown/index.wxml'] = [$gwx65_XC_43, './waimai-mt/npm/r2x/module-container1_5_2/lib/renderer/components/Countdown/index.wxml'];else __wxAppCode__['waimai-mt/npm/r2x/module-container1_5_2/lib/renderer/components/Countdown/index.wxml'] = $gwx65_XC_43( './waimai-mt/npm/r2x/module-container1_5_2/lib/renderer/components/Countdown/index.wxml' );
	;__wxRoute = "waimai-mt/npm/r2x/module-container1_5_2/lib/renderer/components/Countdown/index";__wxRouteBegin = true;__wxAppCurrentFile__="waimai-mt/npm/r2x/module-container1_5_2/lib/renderer/components/Countdown/index.js";define("waimai-mt/npm/r2x/module-container1_5_2/lib/renderer/components/Countdown/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../../../../../mt-app-adaptor.js").Component;Object.defineProperty(exports,"__esModule",{value:!0});var e,i=require("../../util/util.js"),r=["dd","d","HH","H","mm","m","ss","s"];t({properties:{time:{type:null,value:0},childAttr:{type:null,value:[]},styleArr:{type:null,value:[]},onFinishCb:null},data:{lastTime:0,objArr:[]},observers:{time:function(t){var i=this;e&&clearTimeout(e),this.setData({lastTime:this.initTime({time:t}).lastTime},(function(){i.tick()}))}},ready:function(){for(var t=this.properties.childAttr.length,e=[],a=0;a<t;a++){var s={};if(this.properties.childAttr[a]){s.attr=this.properties.childAttr[a];var n=this.properties.styleArr[a],o="";for(var l in n)i.isValidKey(l,n)&&(o+=l+":"+n[l]+";");s.style=o,-1!==r.indexOf(s.attr)?s.data="00":s.data=s.attr,e.push(s)}}this.setData({objArr:e.slice()},(function(){}))},attached:function(){var t=this;this.setData({lastTime:this.initTime(this.properties).lastTime},(function(){t.tick()}))},detached:function(){clearTimeout(e)},methods:{tick:function(){var t=this,i=this.data.lastTime;e&&clearTimeout(e),e=setTimeout((function(){i<1e3?t.setData({lastTime:0},(function(){t.onFinish&&t.onFinish()})):(i-=1e3,t.setData({lastTime:i},(function(){for(var e=t.data.lastTime||0,i=t.properties.objArr,a=0,s=i;a<s.length;a++){var n=s[a];if(n){var o,l,h,d,c=0,f=0,m=0,u=0;d=-1!==n.attr.indexOf("d")||-1!==n.attr.indexOf("dd"),o=-1!==n.attr.indexOf("H")||-1!==n.attr.indexOf("HH"),l=-1!==n.attr.indexOf("m")||-1!==n.attr.indexOf("mm"),h=-1!==n.attr.indexOf("s")||-1!==n.attr.indexOf("ss"),d&&(u=Math.floor(e/864e5)),o&&(c=Math.floor(e%864e5/36e5)),l&&(f=Math.floor(e%36e5/6e4)),h&&(m=Math.floor(e%6e4/1e3));var p=(d?u:"")+(o?("00"+c).slice(-2):"")+(l?("00"+f).slice(-2):"")+(h?("00"+m).slice(-2):"");-1!==r.indexOf(n.attr)&&(n.data=p)}}t.setData({objArr:i}),t.tick()})))}),1e3)},initTime:function(t){var e,i=0;try{i=Number(t.time)||0}catch(t){throw new Error("invalid target properties")}return{lastTime:(e=1e3*i-(new Date).getTime())<0?0:e}},onFinish:function(){this.properties.onFinishCb&&this.triggerEvent("finish",{cbName:this.properties.onFinishCb,params:{}},{})}}});
},{isPage:false,isComponent:true,currentFile:'waimai-mt/npm/r2x/module-container1_5_2/lib/renderer/components/Countdown/index.js'});require("waimai-mt/npm/r2x/module-container1_5_2/lib/renderer/components/Countdown/index.js");