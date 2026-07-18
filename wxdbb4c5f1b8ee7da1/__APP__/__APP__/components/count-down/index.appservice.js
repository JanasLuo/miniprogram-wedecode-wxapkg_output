$gwx_XC_1=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_1 || [];
function gz$gwx_XC_1_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_1_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_1_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_1_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'count-down custom-class'])
Z([[2,'&&'],[[7],[3,'showDay']],[[6],[[7],[3,'countDownData']],[3,'day']]])
Z([[7],[3,'showHour']])
Z([[7],[3,'showMillSecond']])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_1_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_1_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_1=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_1=true;
var x=['./components/count-down/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_1_1()
var l3D=_n('view')
_rz(z,l3D,'class',0,e,s,gg)
var a4D=_v()
_(l3D,a4D)
if(_oz(z,1,e,s,gg)){a4D.wxVkey=1
}
var t5D=_v()
_(l3D,t5D)
if(_oz(z,2,e,s,gg)){t5D.wxVkey=1
}
var e6D=_v()
_(l3D,e6D)
if(_oz(z,3,e,s,gg)){e6D.wxVkey=1
}
a4D.wxXCkey=1
t5D.wxXCkey=1
e6D.wxXCkey=1
_(r,l3D)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_1";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_1();	if (__vd_version_info__.delayedGwx) __wxAppCode__['components/count-down/index.wxml'] = [$gwx_XC_1, './components/count-down/index.wxml'];else __wxAppCode__['components/count-down/index.wxml'] = $gwx_XC_1( './components/count-down/index.wxml' );
	;__wxRoute = "components/count-down/index";__wxRouteBegin = true;__wxAppCurrentFile__="components/count-down/index.js";define("components/count-down/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var e=getApp(),t=require("../../scripts/countdown");e.MovieComponent({externalClasses:["custom-class"],properties:{callback:null,params:{type:Object,observer:function(e,i){var o=e.key,a=e.endTime,n=e.showDay,s=void 0!==n&&n,c=e.showHour,l=void 0!==c&&c,d=e.showMillSecond,r=void 0!==d&&d,h=e.colonStyle,u=void 0!==h&&h,y=e.charteredStyle,m=void 0!==y&&y;this.setData({key:o,endTime:a,showDay:s,showHour:l,showMillSecond:r,colonStyle:u,charteredStyle:m}),i&&t.clear(i.key),this.init(o,a)}}},data:{countDownData:{day:"",hour:"00",minutes:"00",second:"00",millSecond:"0"},showDay:!1,showHour:!1,showMillSecond:!1},pageLifetimes:{show:function(){var e=this.data,t=e.key,i=e.endTime;t&&i&&this.init(t,i)},hide:function(){t.clear(this.data.key)}},detached:function(){t.clear(this.data.key)},methods:{init:function(e,i){var o=this,a=+i-(new Date).getTime();t.initObj(e,{timeLeft:a},["timeLeft"],(function(e){o.setData({countDownData:e.timeLeft_cd}),o._callback(e.timeLeft_cd)}),this.showDay,100)},_callback:function(e){e.second>0||e.minutes>0||e.hour>0||""!==e.day||(t.clear(this.data.key),this.triggerEvent("callback"))}}})}();
},{isPage:false,isComponent:true,currentFile:'components/count-down/index.js'});require("components/count-down/index.js");