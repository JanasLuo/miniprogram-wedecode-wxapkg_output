$gwx14_XC_10=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx14_XC_10 || [];
function gz$gwx14_XC_10_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx14_XC_10_1)return __WXML_GLOBAL__.ops_cached.$gwx14_XC_10_1
__WXML_GLOBAL__.ops_cached.$gwx14_XC_10_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx14_XC_10_1);return __WXML_GLOBAL__.ops_cached.$gwx14_XC_10_1
}
__WXML_GLOBAL__.ops_set.$gwx14_XC_10=z;
__WXML_GLOBAL__.ops_init.$gwx14_XC_10=true;
var x=['./lancer-async/components/common/countdown/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx14_XC_10_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx14_XC_10";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx14_XC_10();	if (__vd_version_info__.delayedGwx) __wxAppCode__['lancer-async/components/common/countdown/index.wxml'] = [$gwx14_XC_10, './lancer-async/components/common/countdown/index.wxml'];else __wxAppCode__['lancer-async/components/common/countdown/index.wxml'] = $gwx14_XC_10( './lancer-async/components/common/countdown/index.wxml' );
	;__wxRoute = "lancer-async/components/common/countdown/index";__wxRouteBegin = true;__wxAppCurrentFile__="lancer-async/components/common/countdown/index.js";define("lancer-async/components/common/countdown/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../@babel/runtime/helpers/slicedToArray"),t=require("../../../utils/utils.js");function n(e){return new Date(Date.parse(e.replace(/-/g,"/"))).getTime()}function r(e,t){return(e=String(e)).length<t&&(e="0"+e),e}Component({properties:{countdown:Object,serverTime:Number,className:String},data:{curCountdownTime:""},observers:{serverTime:function(e){var t=this;e&&(this.countdownTimer&&clearInterval(this.countdownTimer),this.initCountdown(e,(function(){t.triggerEvent("success")})))}},detached:function(){this.countdownTimer&&clearInterval(this.countdownTimer)},methods:{initCountdown:function(i,o){var u=this,c=this.data.countdown,a=c.notiTimes,s=void 0===a?[]:a,m=c.copywriting,v=void 0===m?"":m;if(s.length){this.curServerTime=i;for(var d=function(){var c,a,m,d,T=s[l].notiTime;if(T&&2===T.length&&(c=i,a=e(T,2),m=a[0],d=a[1],c>n(m)&&c<n(d))){var h=0;u.countdownTimer=setInterval((function(){h++,u.curServerTime+=1e3;var i=function(t,i){var o=n(e(i,2)[1]),u=parseInt((o-t)/1e3);if(u<=0)return null;var c={hour:parseInt(u/60/60%24),minute:parseInt(u/60%60),second:parseInt(u%60)},a=r(c.hour,2),s=r(c.minute,2),m=r(c.second,2);return"".concat(a,":").concat(s,":").concat(m)}(u.curServerTime,T);if(30===h&&(h=0,(0,t.getServerTime)().then((function(e){u.curServerTime=e}))),!i)return u.setData({curCountdownTime:""}),clearInterval(u.countdownTimer),void o();var c=v.replace("{time}",i);u.setData({curCountdownTime:c})}),1e3)}},l=0;l<s.length;l++)d()}}}});
},{isPage:false,isComponent:true,currentFile:'lancer-async/components/common/countdown/index.js'});require("lancer-async/components/common/countdown/index.js");