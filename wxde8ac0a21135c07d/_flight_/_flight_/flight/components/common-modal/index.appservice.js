$gwx76_XC_2=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx76_XC_2 || [];
function gz$gwx76_XC_2_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx76_XC_2_1)return __WXML_GLOBAL__.ops_cached.$gwx76_XC_2_1
__WXML_GLOBAL__.ops_cached.$gwx76_XC_2_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'close'])
Z([1,true])
Z([a,[3,'mask position-'],[[7],[3,'positionType']]])
Z([[7],[3,'animation']])
Z([3,'stopBubble'])
Z([a,[3,'modal-'],z[2][2],[3,'-default']])
Z(z[0])
Z([3,'header-close'])
Z([3,'https://p0.meituan.net/travelcube/22aec58d9c7bc9e5cbd7fde153e01b9d2004.png'])
})(__WXML_GLOBAL__.ops_cached.$gwx76_XC_2_1);return __WXML_GLOBAL__.ops_cached.$gwx76_XC_2_1
}
__WXML_GLOBAL__.ops_set.$gwx76_XC_2=z;
__WXML_GLOBAL__.ops_init.$gwx76_XC_2=true;
var x=['./flight/components/common-modal/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx76_XC_2_1()
var lY=_mz(z,'view',['bindtap',0,'catchtouchmove',1,'class',1],[],e,s,gg)
var aZ=_mz(z,'view',['animation',3,'catchtap',1,'class',2],[],e,s,gg)
var t1=_mz(z,'image',['bindtap',6,'class',1,'src',2],[],e,s,gg)
_(aZ,t1)
var e2=_n('slot')
_(aZ,e2)
_(lY,aZ)
_(r,lY)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx76_XC_2";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx76_XC_2();	if (__vd_version_info__.delayedGwx) __wxAppCode__['flight/components/common-modal/index.wxml'] = [$gwx76_XC_2, './flight/components/common-modal/index.wxml'];else __wxAppCode__['flight/components/common-modal/index.wxml'] = $gwx76_XC_2( './flight/components/common-modal/index.wxml' );
	;__wxRoute = "flight/components/common-modal/index";__wxRouteBegin = true;__wxAppCurrentFile__="flight/components/common-modal/index.js";define("flight/components/common-modal/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../@babel/runtime/helpers/regeneratorRuntime"),e=require("../../../@babel/runtime/helpers/asyncToGenerator"),n=require("../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("flight",{privacyMode:!1});Component({properties:{visible:{type:Boolean,default:!1},title:{type:String,default:""},positionType:{type:String,default:""}},data:{animation:{}},ready:function(){this.disableMaskScroll(),this.startAnimation(0)},methods:{close:function(){var n=this;return e(t().mark((function e(){return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:n.startAnimation(400),setTimeout((function(){return n.triggerEvent("close")}),100);case 2:case"end":return t.stop()}}),e)})))()},stopBubble:function(){},disableMaskScroll:function(){},startAnimation:function(t){var e=n.createAnimation({duration:100,timingFunction:"linear",delay:0});e.translateY(t).step(),this.setData({animation:e})}}});
},{isPage:false,isComponent:true,currentFile:'flight/components/common-modal/index.js'});require("flight/components/common-modal/index.js");