$gwx0_XC_41=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx0_XC_41 || [];
function gz$gwx0_XC_41_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx0_XC_41_1)return __WXML_GLOBAL__.ops_cached.$gwx0_XC_41_1
__WXML_GLOBAL__.ops_cached.$gwx0_XC_41_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx0_XC_41_1);return __WXML_GLOBAL__.ops_cached.$gwx0_XC_41_1
}
__WXML_GLOBAL__.ops_set.$gwx0_XC_41=z;
__WXML_GLOBAL__.ops_init.$gwx0_XC_41=true;
var x=['./subPackages/ticket/confirm-regift/count-down/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx0_XC_41_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx0_XC_41";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx0_XC_41();	if (__vd_version_info__.delayedGwx) __wxAppCode__['subPackages/ticket/confirm-regift/count-down/index.wxml'] = [$gwx0_XC_41, './subPackages/ticket/confirm-regift/count-down/index.wxml'];else __wxAppCode__['subPackages/ticket/confirm-regift/count-down/index.wxml'] = $gwx0_XC_41( './subPackages/ticket/confirm-regift/count-down/index.wxml' );
	;__wxRoute = "subPackages/ticket/confirm-regift/count-down/index";__wxRouteBegin = true;__wxAppCurrentFile__="subPackages/ticket/confirm-regift/count-down/index.js";define("subPackages/ticket/confirm-regift/count-down/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../@babel/runtime/helpers/interopRequireDefault").default,t=(e(require("../../../../lib/regenerator.js")),e(require("../../../../lib/count-down/index")));Component({properties:{remainTime:{type:Number}},data:{timer:null,day:"",hour:"",minute:"",second:""},ready:function(){this.startCountDown()},detached:function(){this.timer&&this.timer.stop()},methods:{startCountDown:function(){var e=this;this.timer&&this.timer.stop(),this.timer=new t.default,this.timer.start(this.properties.remainTime,1e3,(function(t,i,r,n,o){var s=i>0?"".concat(i,"天"):"",a=r<10?"0"+r:r,u=n<10?"0"+n:n,m=o<10?"0"+o:o;e.setData({day:s,hour:a,minute:u,second:m}),t&&e.triggerEvent("end")}))}}});
},{isPage:false,isComponent:true,currentFile:'subPackages/ticket/confirm-regift/count-down/index.js'});require("subPackages/ticket/confirm-regift/count-down/index.js");