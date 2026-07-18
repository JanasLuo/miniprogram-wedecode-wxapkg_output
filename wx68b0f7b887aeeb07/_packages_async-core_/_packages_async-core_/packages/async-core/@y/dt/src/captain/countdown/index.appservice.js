$gwx61_XC_0=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx61_XC_0 || [];
function gz$gwx61_XC_0_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx61_XC_0_1)return __WXML_GLOBAL__.ops_cached.$gwx61_XC_0_1
__WXML_GLOBAL__.ops_cached.$gwx61_XC_0_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'main'])
Z([[2,'||'],[[2,'==='],[[6],[[7],[3,'opt']],[3,'layout']],[1,'big']],[[2,'==='],[[6],[[7],[3,'opt']],[3,'layout']],[1,'out']]])
Z([[7],[3,'showDay']])
})(__WXML_GLOBAL__.ops_cached.$gwx61_XC_0_1);return __WXML_GLOBAL__.ops_cached.$gwx61_XC_0_1
}
__WXML_GLOBAL__.ops_set.$gwx61_XC_0=z;
__WXML_GLOBAL__.ops_init.$gwx61_XC_0=true;
var x=['./packages/async-core/@y/dt/src/captain/countdown/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx61_XC_0_1()
var oB=_n('view')
_rz(z,oB,'class',0,e,s,gg)
var xC=_v()
_(oB,xC)
if(_oz(z,1,e,s,gg)){xC.wxVkey=1
}
var oD=_v()
_(oB,oD)
if(_oz(z,2,e,s,gg)){oD.wxVkey=1
}
xC.wxXCkey=1
oD.wxXCkey=1
_(r,oB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx61_XC_0";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx61_XC_0();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-core/@y/dt/src/captain/countdown/index.wxml'] = [$gwx61_XC_0, './packages/async-core/@y/dt/src/captain/countdown/index.wxml'];else __wxAppCode__['packages/async-core/@y/dt/src/captain/countdown/index.wxml'] = $gwx61_XC_0( './packages/async-core/@y/dt/src/captain/countdown/index.wxml' );
	;__wxRoute = "packages/async-core/@y/dt/src/captain/countdown/index";__wxRouteBegin = true;__wxAppCurrentFile__="packages/async-core/@y/dt/src/captain/countdown/index.js";define("packages/async-core/@y/dt/src/captain/countdown/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("bSkk",Object.assign({},require("../../../../../c.js").modules,require("~/v.js").modules,{bSkk:function(t,e,s){s.r(e);var o=s("EqB2"),r=s("gDWu"),n=s("twfl"),i={mixins:[Object(o.a)({optDesc:n.a})],logicData:()=>({countdown:{day:0,hour:0,minute:0,second:0},started:!1,ended:!1}),computed:{statusText(){var t=r.b[this.status];return this.opt&&this.opt.layout===r.a.BIG?t+("ended"!==this.status?"仅剩":""):t},status(){return this.started?this.ended?"ended":"running":"notBegin"},showTag(){return this.opt.layout===r.a.BIG||this.opt.layout===r.a.OUT},showDay(){return!this.opt.hideZeroDay||this.hasDay},timeRecord(){return this.opt.controlled?this.opt.current:this.countdown||this.opt.defaultCountdown},hasDay(){return 0!==this.timeRecord.day},day(){return this.timeRecord.day},hour(){return Object(r.d)(this.timeRecord.hour)},minute(){return Object(r.d)(this.timeRecord.minute)},second(){return Object(r.d)(this.timeRecord.second)},dayUnit(){return this.opt.separator[0]},hourUnit(){return this.opt.separator[1]},minuteUnit(){return this.opt.separator[2]}},created(){this.opt.preventInit||this.opt.controlled||this.updateCountdown()},methods:{onCountdownStart(){this.$emit("started")},setCountdownOver(){this.$emit("ended")},updateCountdown(){var t=new Date().getTime(),e=this.opt&&this.opt.start||this.start,s=this.opt&&this.opt.end||this.end;t<e?(this.countdown=Object(r.c)(t,e),setTimeout(this.updateCountdown,1e3)):t<s?(this.started||(this.started=!0,this.onCountdownStart()),this.countdown=Object(r.c)(t,s),setTimeout(this.updateCountdown,1e3)):(this.started=!0,this.ended=!0,this.setCountdownOver())}},ud:!0},d=s("9ZMt");e.default=d.default.component(i)}}));
},{isPage:false,isComponent:true,currentFile:'packages/async-core/@y/dt/src/captain/countdown/index.js'});require("packages/async-core/@y/dt/src/captain/countdown/index.js");