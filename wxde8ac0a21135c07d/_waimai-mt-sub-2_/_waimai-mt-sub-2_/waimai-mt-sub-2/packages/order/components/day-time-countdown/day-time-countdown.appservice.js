$gwx67_XC_6=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx67_XC_6 || [];
function gz$gwx67_XC_6_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx67_XC_6_1)return __WXML_GLOBAL__.ops_cached.$gwx67_XC_6_1
__WXML_GLOBAL__.ops_cached.$gwx67_XC_6_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'value']])
Z([[7],[3,'prefix']])
})(__WXML_GLOBAL__.ops_cached.$gwx67_XC_6_1);return __WXML_GLOBAL__.ops_cached.$gwx67_XC_6_1
}
__WXML_GLOBAL__.ops_set.$gwx67_XC_6=z;
__WXML_GLOBAL__.ops_init.$gwx67_XC_6=true;
var x=['./waimai-mt-sub-2/packages/order/components/day-time-countdown/day-time-countdown.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx67_XC_6_1()
var o2E=_v()
_(r,o2E)
if(_oz(z,0,e,s,gg)){o2E.wxVkey=1
var f3E=_v()
_(o2E,f3E)
if(_oz(z,1,e,s,gg)){f3E.wxVkey=1
}
f3E.wxXCkey=1
}
o2E.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx67_XC_6";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx67_XC_6();	if (__vd_version_info__.delayedGwx) __wxAppCode__['waimai-mt-sub-2/packages/order/components/day-time-countdown/day-time-countdown.wxml'] = [$gwx67_XC_6, './waimai-mt-sub-2/packages/order/components/day-time-countdown/day-time-countdown.wxml'];else __wxAppCode__['waimai-mt-sub-2/packages/order/components/day-time-countdown/day-time-countdown.wxml'] = $gwx67_XC_6( './waimai-mt-sub-2/packages/order/components/day-time-countdown/day-time-countdown.wxml' );
	;__wxRoute = "waimai-mt-sub-2/packages/order/components/day-time-countdown/day-time-countdown";__wxRouteBegin = true;__wxAppCurrentFile__="waimai-mt-sub-2/packages/order/components/day-time-countdown/day-time-countdown.js";define("waimai-mt-sub-2/packages/order/components/day-time-countdown/day-time-countdown.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";(0,require("../../../../../waimai-mt/mt-app-adaptor.js").Component)({properties:{prefix:{type:String,value:""},value:{type:Number,value:0,observer:function(t){this.restart(t)}}},externalClasses:["countdown-class","countdown-text-class","countdown-colon-class","countdown-number-class"],data:{day:"0",hour:"00",minute:"00",second:"00"},ready:function(){this.startTime=+new Date,this.timer=null,this.totalTime=0,this.updateTime=this.updateTime.bind(this),this.restart(this.data.value)},detached:function(){this.reset()},methods:{formatValue:function(t){var e=t,i=0,a=0,s=0,r=0;if(e>0){var n=e-86400*(i=Number.parseInt(e/86400,10)),o=n-3600*(a=Math.floor(n/3600)%24);r=o-60*(s=Math.floor(o/60)%60)}return{day:i,hour:a=a<10?"0"+a:""+a,minute:s=s<10?"0"+s:""+s,second:r=r<10?"0"+r:""+r}},reset:function(){this.startTime=+new Date,clearTimeout(this.timer)},restart:function(t){this.reset(),t>0&&(this.totalTime=t,this.updateTime())},updateTime:function(){var t=this,e=+new Date-this.startTime,i=this.totalTime-Math.floor(e/1e3);i<=0&&(i=0,this.reset(),this.triggerEvent("timeend"));var a=this.formatValue(i),s=a.day,r=a.hour,n=a.minute,o=a.second,u={};s!==this.data.day&&(u.day=s),r!==this.data.hour&&(u.hour=r),n!==this.data.minute&&(u.minute=n),o!==this.data.second&&(u.second=o),this.setData(u),0!==i&&(this.timer=setTimeout((function(){return t.updateTime()}),1e3))}}});
},{isPage:false,isComponent:true,currentFile:'waimai-mt-sub-2/packages/order/components/day-time-countdown/day-time-countdown.js'});require("waimai-mt-sub-2/packages/order/components/day-time-countdown/day-time-countdown.js");